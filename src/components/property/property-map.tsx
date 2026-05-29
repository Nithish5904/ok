"use client";

import * as React from "react";
import { MapPin, Navigation } from "lucide-react";

interface Props {
  latitude?: number | null;
  longitude?: number | null;
  address: string;
  city: string;
}

/**
 * Embedded Google Map.
 * If NEXT_PUBLIC_GOOGLE_MAPS_API_KEY is set, uses Google Maps Embed API.
 * Otherwise, falls back to OpenStreetMap embed (no API key needed) so the
 * map always works out-of-the-box.
 */
export function PropertyMap({ latitude, longitude, address, city }: Props) {
  const hasCoords = latitude != null && longitude != null;
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const mapSrc = React.useMemo(() => {
    if (apiKey) {
      const q = hasCoords
        ? `${latitude},${longitude}`
        : encodeURIComponent(`${address}, ${city}`);
      return `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${q}&zoom=15`;
    }
    // OSM fallback - no API key required
    if (hasCoords) {
      const lat = latitude!;
      const lon = longitude!;
      const delta = 0.01;
      return `https://www.openstreetmap.org/export/embed.html?bbox=${lon - delta}%2C${lat - delta}%2C${lon + delta}%2C${lat + delta}&layer=mapnik&marker=${lat}%2C${lon}`;
    }
    // No coords - generic city search via OSM nominatim
    return `https://www.openstreetmap.org/export/embed.html?bbox=${72.7}%2C${18.9}%2C${73.1}%2C${19.3}&layer=mapnik`;
  }, [apiKey, hasCoords, latitude, longitude, address, city]);

  const directionsUrl = hasCoords
    ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${address}, ${city}`)}`;

  return (
    <div className="rounded-2xl border border-border/60 bg-card overflow-hidden">
      <div className="p-5 flex items-center justify-between border-b border-border/60">
        <div>
          <h3 className="font-display text-xl font-semibold flex items-center gap-2">
            <MapPin className="h-4 w-4 text-gold-500" />
            Location
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            {address}, {city}
          </p>
        </div>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background hover:bg-accent text-sm font-medium transition-colors"
        >
          <Navigation className="h-3.5 w-3.5" />
          Directions
        </a>
      </div>
      <div className="aspect-[16/9] bg-muted">
        <iframe
          src={mapSrc}
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          title="Property location"
        />
      </div>
    </div>
  );
}
