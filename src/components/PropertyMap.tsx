import { useState } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Navigation, MapPin } from 'lucide-react';
import {
  OFFICE_LOCATION,
  DEMO_PROPERTIES,
  type PropertyListing,
} from '../data/propertiesData';

interface PropertyMapProps {
  onSelectProperty?: (property: PropertyListing) => void;
}

const MAPS_API_KEY = (import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined) ?? '';

function OfficeMarker() {
  const [open, setOpen] = useState(true);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={OFFICE_LOCATION.coordinates}
        title={OFFICE_LOCATION.label}
        onClick={() => setOpen((prev) => !prev)}
      >
        <Pin
          background="#B88E44"
          borderColor="#071529"
          glyphColor="#071529"
          scale={1.25}
        />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={260}
          onCloseClick={() => setOpen(false)}
        >
          <div className="p-1 text-[#0B1F3A]">
            <p className="text-xs font-semibold">{OFFICE_LOCATION.label}</p>
            <p className="text-xs text-slate-600 mt-1">
              {OFFICE_LOCATION.addressLine1}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              {OFFICE_LOCATION.addressLine2}
            </p>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function ListingMarker({
  property,
  onSelect,
}: {
  property: PropertyListing;
  onSelect?: (property: PropertyListing) => void;
}) {
  const [open, setOpen] = useState(false);
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={property.coordinates}
        title={property.title}
        onClick={() => setOpen(true)}
      >
        <Pin
          background="#0B1F3A"
          borderColor="#FFFFFF"
          glyphColor="#D1AA62"
          scale={0.95}
        />
      </AdvancedMarker>
      {open && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setOpen(false)}
        >
          <div className="p-1 text-[#0B1F3A]">
            <p className="text-[11px] font-medium text-[#9A7432]">
              {property.type} · Demo
            </p>
            <p className="text-xs font-semibold mt-0.5">{property.title}</p>
            <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
              {property.priceDisplay}
            </p>
            {onSelect && (
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onSelect(property);
                }}
                className="mt-2 text-xs font-semibold text-[#0B1F3A] underline hover:text-[#9A7432] cursor-pointer"
              >
                View Listing Details
              </button>
            )}
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function PropertyMap({ onSelectProperty }: PropertyMapProps) {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${OFFICE_LOCATION.coordinates.lat},${OFFICE_LOCATION.coordinates.lng}`;

  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
      <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100">
        <div>
          <p className="text-xs font-medium text-[#9A7432] mb-1">
            Placeholder Business Location · Demo Map
          </p>
          <h3 className="font-display text-2xl font-semibold text-[#0B1F3A]">
            Visit Our Advisory Desk
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
            <span>
              {OFFICE_LOCATION.addressLine1}, {OFFICE_LOCATION.addressLine2}
            </span>
          </p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-[#0B1F3A] text-white text-xs sm:text-sm font-semibold hover:bg-[#132D52] transition-colors whitespace-nowrap shrink-0"
        >
          <Navigation className="w-4 h-4" aria-hidden="true" />
          <span>Get Directions</span>
        </a>
      </div>

      {/* Explicit container height prevents Google Maps 0x0 collapse */}
      <div className="w-full h-[380px] sm:h-[420px] bg-slate-100 relative">
        {MAPS_API_KEY ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={['marker']}
            language="en"
            region="IN"
          >
            <GoogleMap
              mapId="DEMO_MAP_ID"
              defaultCenter={OFFICE_LOCATION.coordinates}
              defaultZoom={11}
              gestureHandling="cooperative"
              streetViewControl={false}
              mapTypeControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <OfficeMarker />
              {DEMO_PROPERTIES.map((p) => (
                <ListingMarker
                  key={p.id}
                  property={p}
                  onSelect={onSelectProperty}
                />
              ))}
            </GoogleMap>
          </APIProvider>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100 text-slate-700">
            <MapPin className="w-10 h-10 text-[#9A7432] mb-3" />
            <p className="font-display text-2xl font-semibold text-[#0B1F3A]">
              Google Maps Unavailable
            </p>
            <p className="text-sm text-slate-600 mt-1 max-w-md">
              A Google Maps API key is not configured in this environment. You
              can still open the placeholder destination directly using Get
              Directions above.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
