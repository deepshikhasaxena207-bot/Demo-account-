import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import multer from 'multer';
import mammoth from 'mammoth';
import * as XLSX from 'xlsx';
import JSZip from 'jszip';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';
import { DEMO_PROPERTIES } from './src/data/propertiesData.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' }));

// Upload middleware strictly in memory (never written to disk)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 20 * 1024 * 1024, // 20 MB max
  },
});

const ALLOWED_DOC_MIMES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation',
]);

const EXT_TO_MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured on the server.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: { 'User-Agent': 'aistudio-build' },
    },
  });
}

function getUpstreamErrorMessage(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY is not configured')) {
    return {
      status: 503,
      message: 'The server API key is not configured yet. Please check Settings > Secrets.',
    };
  }
  if (raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID') || raw.includes('403')) {
    return {
      status: 403,
      message: 'API key validation failed. Please verify the key in Settings > Secrets.',
    };
  }
  if (raw.includes('RESOURCE_EXHAUSTED') || raw.includes('429')) {
    return {
      status: 429,
      message: 'API quota reached. Please wait a moment and try again.',
    };
  }
  return {
    status: 500,
    message: raw.slice(0, 300) || 'An error occurred while processing the request.',
  };
}

// Extract clean text from Office documents if raw inline MIME is rejected by the model
async function extractOfficeText(buffer: Buffer, ext: string): Promise<string> {
  if (ext === '.docx') {
    const result = await mammoth.extractRawText({ buffer });
    return result.value.trim();
  }
  if (ext === '.xlsx') {
    const workbook = XLSX.read(buffer, { type: 'buffer' });
    const parts: string[] = [];
    for (const sheetName of workbook.SheetNames.slice(0, 12)) {
      const sheet = workbook.Sheets[sheetName];
      const csv = XLSX.utils.sheet_to_csv(sheet);
      if (csv.trim()) {
        parts.push(`--- Sheet: ${sheetName} ---\n${csv.slice(0, 18000)}`);
      }
    }
    return parts.join('\n\n').trim();
  }
  if (ext === '.pptx') {
    const zip = await JSZip.loadAsync(buffer);
    const slideFiles = Object.keys(zip.files)
      .filter((name) => /^ppt\/slides\/slide\d+\.xml$/i.test(name))
      .sort((a, b) => {
        const na = Number(a.match(/\d+/)?.[0] || 0);
        const nb = Number(b.match(/\d+/)?.[0] || 0);
        return na - nb;
      });
    const slides: string[] = [];
    for (const file of slideFiles.slice(0, 40)) {
      const xml = await zip.files[file].async('text');
      const matches = xml.match(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g) ?? [];
      const text = matches
        .map((m) =>
          m
            .replace(/<[^>]+>/g, '')
            .replace(/&amp;/g, '&')
            .replace(/&lt;/g, '<')
            .replace(/&gt;/g, '>')
            .replace(/&quot;/g, '"')
            .replace(/&#39;/g, "'")
            .trim()
        )
        .filter(Boolean)
        .join(' ');
      if (text) {
        const num = file.match(/\d+/)?.[0] || '?';
        slides.push(`Slide ${num}: ${text}`);
      }
    }
    return slides.join('\n\n').trim();
  }
  return '';
}

function buildPropertyDocumentText(p: (typeof DEMO_PROPERTIES)[number]): string {
  return [
    `Title: ${p.title}`,
    `Transaction: ${p.transaction}`,
    `Type: ${p.type}`,
    `Category: ${p.category}`,
    `Location: ${p.location}`,
    `Price: ${p.priceDisplay}`,
    p.bedrooms ? `Bedrooms: ${p.bedrooms}` : '',
    p.bathrooms ? `Bathrooms: ${p.bathrooms}` : '',
    `Area: ${p.areaDisplay}`,
    `Overview: ${p.shortDescription} ${p.fullDescription}`,
    `Features: ${p.features.join(', ')}`,
    `Nearby: ${p.nearbyFacilities.join(', ')}`,
  ]
    .filter(Boolean)
    .join('\n');
}

function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  if (len === 0) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

// In-memory cache of property embeddings (recomputed only on cold boot)
let propertyEmbeddingsCache: Record<string, number[]> | null = null;

async function ensurePropertyEmbeddings(ai: GoogleGenAI): Promise<Record<string, number[]>> {
  if (propertyEmbeddingsCache) return propertyEmbeddingsCache;

  const docs = DEMO_PROPERTIES.map((p) => buildPropertyDocumentText(p));
  const result = await ai.models.embedContent({
    model: 'gemini-embedding-2',
    contents: docs,
  });

  const embeddingsList = result.embeddings ?? [];
  const cache: Record<string, number[]> = {};
  DEMO_PROPERTIES.forEach((p, idx) => {
    const vec = embeddingsList[idx]?.values;
    if (Array.isArray(vec) && vec.length > 0) {
      cache[p.id] = vec;
    }
  });

  if (Object.keys(cache).length === 0) {
    throw new Error('Could not compute property embeddings.');
  }

  propertyEmbeddingsCache = cache;
  return cache;
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// 1. Analyze uploaded PDF, DOCX, XLSX, PPTX with gemini-helium
app.post('/api/analyze-document', upload.single('file'), async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      res.status(400).json({ error: 'Please upload a PDF, Word (.docx), Excel (.xlsx), or PowerPoint (.pptx) file.' });
      return;
    }

    const ext = path.extname(file.originalname || '').toLowerCase();
    const resolvedMime = ALLOWED_DOC_MIMES.has(file.mimetype) ? file.mimetype : EXT_TO_MIME[ext];

    if (!resolvedMime || !ALLOWED_DOC_MIMES.has(resolvedMime)) {
      res.status(400).json({
        error: 'Unsupported file format. Upload PDF (.pdf), Word (.docx), Excel (.xlsx), or PowerPoint (.pptx).',
      });
      return;
    }

    const question =
      typeof req.body?.question === 'string' ? req.body.question.trim().slice(0, 800) : '';
    const promptInstruction = question
      ? `Analyze this uploaded real estate document and answer the user's question thoroughly and concisely.\n\nUser Question: ${question}`
      : 'Analyze this uploaded real estate document. Provide a crisp executive summary, extract structured property/financial details (prices, areas, dates, parties, clauses, payment schedules if present), highlight key items to double-check before signing or proceeding, and note any missing information.';

    const systemInstruction =
      'You are a careful real estate document review assistant. Ground every statement strictly in the uploaded file. Never fabricate figures or clauses not present in the document. Note briefly that your output is informational and does not replace formal legal review. Respond in valid JSON matching the provided schema.';

    const responseSchema = {
      type: 'object',
      properties: {
        documentType: { type: 'string', description: 'Short label for the document type, e.g. Property Brochure, Draft Lease, Cost Sheet.' },
        summary: { type: 'string', description: 'Concise 2-4 sentence executive summary grounded in the file.' },
        keyPoints: {
          type: 'array',
          items: { type: 'string' },
          description: 'Important takeaways directly supported by the document.',
        },
        extractedDetails: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              label: { type: 'string' },
              value: { type: 'string' },
            },
            required: ['label', 'value'],
          },
          description: 'Key structured fields such as price, area, address, payment milestones, dates, or parties.',
        },
        itemsToVerify: {
          type: 'array',
          items: { type: 'string' },
          description: 'Clauses, missing fields, or discrepancies worth confirming with the dealer or legal advisor.',
        },
        answer: {
          type: 'string',
          description: 'Direct answer to the user question if one was asked, otherwise a helpful closing note.',
        },
      },
      required: ['documentType', 'summary', 'keyPoints', 'extractedDetails', 'itemsToVerify', 'answer'],
    };

    const ai = getGeminiClient();
    const base64Data = file.buffer.toString('base64');

    let interaction;
    try {
      // Pass document with its standard MIME type directly via inline data block
      interaction = await ai.interactions.create({
        model: 'gemini-helium',
        system_instruction: systemInstruction,
        input: [
          {
            type: 'document',
            mime_type: resolvedMime,
            data: base64Data,
          },
          {
            type: 'text',
            text: `Filename: ${file.originalname}\n\n${promptInstruction}`,
          },
        ],
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: responseSchema,
        },
        store: false,
      });
    } catch (inlineErr: unknown) {
      // If Office MIME type is not accepted natively by the inline document decoder, parse text cleanly from the actual uploaded file
      if (ext === '.docx' || ext === '.xlsx' || ext === '.pptx') {
        const extracted = await extractOfficeText(file.buffer, ext);
        if (!extracted) {
          throw inlineErr;
        }
        interaction = await ai.interactions.create({
          model: 'gemini-helium',
          system_instruction: systemInstruction,
          input: `Filename: ${file.originalname}\nDocument Content:\n${extracted.slice(0, 60000)}\n\n${promptInstruction}`,
          response_format: {
            type: 'text',
            mime_type: 'application/json',
            schema: responseSchema,
          },
          store: false,
        });
      } else {
        throw inlineErr;
      }
    }

    const rawJson = interaction.output_text?.trim() || '{}';
    let analysis;
    try {
      analysis = JSON.parse(rawJson);
    } catch {
      analysis = {
        documentType: 'Uploaded Document',
        summary: rawJson.slice(0, 1200),
        keyPoints: [],
        extractedDetails: [],
        itemsToVerify: [],
        answer: '',
      };
    }

    res.json({
      fileName: file.originalname,
      mimeType: resolvedMime,
      sizeBytes: file.size,
      analysis,
    });
  } catch (err) {
    const mapped = getUpstreamErrorMessage(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

// 2. Semantic & Multimodal Property Search & Match with gemini-embedding-2
app.post('/api/semantic-match', upload.single('image'), async (req, res) => {
  try {
    const query =
      typeof req.body?.query === 'string' ? req.body.query.trim().slice(0, 500) : '';
    const transactionFilter =
      req.body?.transaction === 'Buy' || req.body?.transaction === 'Rent'
        ? req.body.transaction
        : 'All';
    const imageFile = req.file;

    if (!query && !imageFile) {
      res.status(400).json({ error: 'Enter a description or attach a reference photo to find matching properties.' });
      return;
    }

    if (imageFile && !['image/jpeg', 'image/png', 'image/webp'].includes(imageFile.mimetype)) {
      res.status(400).json({ error: 'Reference photo must be a JPG, PNG, or WebP image.' });
      return;
    }

    const ai = getGeminiClient();
    const cache = await ensurePropertyEmbeddings(ai);

    // Embed user's multimodal query (text, image, or both)
    const queryParts: Array<string | { inlineData: { data: string; mimeType: string } }> = [];
    if (query) {
      queryParts.push(query);
    }
    if (imageFile) {
      queryParts.push({
        inlineData: {
          data: imageFile.buffer.toString('base64'),
          mimeType: imageFile.mimetype,
        },
      });
    }

    const queryResult = await ai.models.embedContent({
      model: 'gemini-embedding-2',
      contents: queryParts.length === 1 ? queryParts[0] : queryParts,
    });

    const vectors = (queryResult.embeddings ?? [])
      .map((e) => e.values)
      .filter((v): v is number[] => Array.isArray(v) && v.length > 0);

    if (vectors.length === 0) {
      res.status(502).json({ error: 'Could not generate a search embedding for your query.' });
      return;
    }

    // Average normalized vectors if both text & reference image were provided
    const dim = vectors[0].length;
    const queryVector = new Array<number>(dim).fill(0);
    for (const vec of vectors) {
      const mag = Math.sqrt(vec.reduce((sum, x) => sum + x * x, 0)) || 1;
      for (let i = 0; i < dim; i++) {
        queryVector[i] += (vec[i] ?? 0) / mag;
      }
    }

    const scored = DEMO_PROPERTIES.filter((p) =>
      transactionFilter === 'All' ? true : p.transaction === transactionFilter
    )
      .map((p) => {
        const docVec = cache[p.id];
        const rawScore = docVec ? cosineSimilarity(queryVector, docVec) : 0;
        const matchPercent = Math.max(0, Math.min(99, Math.round(rawScore * 100)));
        return {
          id: p.id,
          similarity: Number(rawScore.toFixed(4)),
          matchPercent,
        };
      })
      .sort((a, b) => b.similarity - a.similarity);

    res.json({
      query,
      usedImage: Boolean(imageFile),
      matches: scored,
    });
  } catch (err) {
    const mapped = getUpstreamErrorMessage(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

// 3. Grounded Web Locality Snapshot via gemini-helium + google_search
app.post('/api/locality-brief', async (req, res) => {
  try {
    const topic = typeof req.body?.topic === 'string' ? req.body.topic.trim().slice(0, 300) : '';
    if (!topic) {
      res.status(400).json({ error: 'Please enter a neighborhood or real estate topic.' });
      return;
    }

    const ai = getGeminiClient();
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'You are a concise real estate locality researcher. Provide a balanced, factual overview with practical points for prospective buyers or tenants (connectivity, amenities, market context, and checklist items). Avoid unverified price guarantees.',
      input: `Research this real estate neighborhood or property query: ${topic}`,
      tools: [{ type: 'google_search' }],
      store: false,
    });

    const sources: Array<{ url: string; title?: string }> = [];
    const seen = new Set<string>();
    for (const step of interaction.steps ?? []) {
      if (step.type === 'model_output') {
        for (const block of step.content ?? []) {
          if (block.type === 'text') {
            for (const ann of block.annotations ?? []) {
              if (ann.type === 'url_citation' && ann.url && !seen.has(ann.url)) {
                seen.add(ann.url);
                sources.push({ url: ann.url, title: ann.title });
              }
            }
          }
        }
      }
    }

    res.json({
      topic,
      summary: interaction.output_text?.trim() || 'No summary returned.',
      sources: sources.slice(0, 8),
    });
  } catch (err) {
    const mapped = getUpstreamErrorMessage(err);
    res.status(mapped.status).json({ error: mapped.message });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Aurelia Estates server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
