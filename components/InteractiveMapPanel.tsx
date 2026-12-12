'use client';

import { useState } from 'react';
import {
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
} from '@vis.gl/react-google-maps';
import { Navigation, Star } from 'lucide-react';
import { El7araPlaceDetails, formatCleanAddress } from '@/lib/place-types';
import { Locale } from '@/lib/i18n';

interface InteractiveMapPanelProps {
  place: El7araPlaceDetails | null;
  locale: Locale;
  destination: google.maps.LatLngLiteral;
  className?: string;
}

export function InteractiveMapPanel({
  place,
  locale,
  destination,
  className = 'relative w-full h-[360px] sm:h-[420px] overflow-hidden bg-[#16120E]',
}: InteractiveMapPanelProps) {
  const [mainMarkerRef, mainMarker] = useAdvancedMarkerRef();
  const [mainInfoOpen, setMainInfoOpen] = useState(true);

  const googleMapsUrl =
    place?.googleMapsLinks?.directionsUri ||
    place?.googleMapsUri ||
    'https://maps.app.goo.gl/CpFyckM2KmUmjBFG7';

  return (
    <div className={className}>
      <GoogleMap
        mapId="DEMO_MAP_ID"
        colorScheme="DARK"
        defaultCenter={destination}
        defaultZoom={16}
        gestureHandling="greedy"
        mapTypeControl={false}
        streetViewControl={true}
        fullscreenControl={true}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <AdvancedMarker
          ref={mainMarkerRef}
          position={destination}
          title={place?.displayName?.text || 'El7ara Cafe'}
          zIndex={50}
          onClick={() => setMainInfoOpen(true)}
        >
          <Pin
            background="#D49A56"
            borderColor="#FAF8F4"
            glyphColor="#14110E"
            scale={1.3}
          />
        </AdvancedMarker>

        {mainInfoOpen && mainMarker && (
          <InfoWindow
            anchor={mainMarker}
            maxWidth={270}
            onCloseClick={() => setMainInfoOpen(false)}
          >
            <div
              dir={locale === 'ar' ? 'rtl' : 'ltr'}
              className="p-2 bg-[#1D1814] text-[#F5EFE6] font-sans rounded-sm"
            >
              <p className="text-xs font-medium text-[#D49A56]">
                {place?.primaryTypeDisplayName?.text ||
                  (locale === 'ar'
                    ? 'مقهى · المندرة بحري'
                    : 'Cafe · Al Mandarah Bahri')}
              </p>
              <h3 className="text-sm font-semibold text-[#FAF8F4] mt-0.5">
                {place?.displayName?.text ||
                  (locale === 'ar' ? 'مقهى الحارة' : 'El7ara Cafe')}
              </h3>
              <p className="text-xs text-[#C9BEB0] mt-1 leading-relaxed">
                {formatCleanAddress(
                  place?.shortFormattedAddress || place?.formattedAddress,
                  locale === 'ar'
                    ? 'المندرة بحري، قسم ثان المنتزه، الإسكندرية'
                    : 'Al Mandarah Bahri, Montaza 2, Alexandria'
                )}
              </p>
              <div className="flex items-center gap-3 mt-2 pt-2 border-t border-[#F5EFE6]/15">
                {typeof place?.rating === 'number' && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold tabular-nums text-[#FAF8F4]">
                    <Star className="w-3.5 h-3.5 text-[#D49A56] fill-[#D49A56]" />
                    {place.rating.toFixed(1)}
                  </span>
                )}
                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#D49A56] hover:underline"
                >
                  <Navigation className="w-3 h-3" />
                  {locale === 'ar' ? 'افتح في خرائط جوجل' : 'Open in Google Maps'}
                </a>
              </div>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}
