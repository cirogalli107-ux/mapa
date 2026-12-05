import { useState, useEffect, useCallback } from 'react';
import type { GeoFeature } from '@/data/geoData';

interface USGSFeature {
  id: string;
  properties: { mag: number | null; place: string; time: number; updated: number; url: string; status: string; tsunami: number; sig: number; title: string };
  geometry: { type: string; coordinates: [number, number, number] };
}
interface USGSResponse { features: USGSFeature[]; metadata?: { generated?: number; count?: number; title?: string } }

function magnitudeToClassification(mag: number) {
  if (mag >= 8) return `Magnitud ${mag.toFixed(1)} — Gran terremoto`;
  if (mag >= 7) return `Magnitud ${mag.toFixed(1)} — Mayor`;
  if (mag >= 6) return `Magnitud ${mag.toFixed(1)} — Fuerte`;
  if (mag >= 5) return `Magnitud ${mag.toFixed(1)} — Moderado`;
  if (mag >= 4) return `Magnitud ${mag.toFixed(1)} — Ligero`;
  if (mag >= 3) return `Magnitud ${mag.toFixed(1)} — Menor`;
  return `Magnitud ${mag.toFixed(1)} — Micro`;
}

function usgsToGeoFeature(event: USGSFeature): GeoFeature | null {
  const [lon, lat, depth] = event.geometry.coordinates;
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const mag = event.properties.mag ?? 0;
  const date = new Date(event.properties.time);
  const ageMinutes = Math.max(0, Math.round((Date.now() - event.properties.time) / 60000));
  const ageText = ageMinutes < 1 ? 'hace menos de un minuto' : ageMinutes < 60 ? `hace ${ageMinutes} min` : `hace ${Math.round(ageMinutes / 60)} h`;
  return {
    id: `usgs-${event.id}`,
    name: event.properties.place || 'Ubicación no especificada',
    lat, lon, type: 'earthquake',
    classification: magnitudeToClassification(mag),
    description: `Evento sísmico registrado ${ageText}. Profundidad hipocentral: ${Number.isFinite(depth) ? depth.toFixed(1) : 's/d'} km. Datos del catálogo USGS; los parámetros pueden actualizarse a medida que se revisa el evento.`,
    formation: 'Liberación súbita de energía por ruptura o deslizamiento en una falla, o por otros procesos sísmicos.',
    facts: [
      `Magnitud reportada: ${mag.toFixed(1)}`,
      `Profundidad: ${Number.isFinite(depth) ? `${depth.toFixed(1)} km` : 'No informada'}`,
      `Fecha y hora UTC: ${date.toISOString().replace('T', ' ').slice(0, 19)}`,
      `Última actualización del evento: ${new Date(event.properties.updated).toISOString().replace('T', ' ').slice(0, 19)} UTC`,
      `Tsunami: ${event.properties.tsunami ? 'posible alerta asociada; consultar el aviso oficial' : 'sin indicador de tsunami en este registro'}`,
      `Estado del registro: ${event.properties.status || 'no informado'}`,
    ].join('\n'),
    source: `USGS ComCat · ${event.properties.url}`,
  };
}

// USGS publica feeds GeoJSON globales y los actualiza aproximadamente cada minuto.
// all_week permite mostrar también sismos pequeños detectados durante los últimos 7 días.
const FEED_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_week.geojson';
const REFRESH_MS = 60 * 1000;
const MAX_EVENTS = 10000;

export function useUSGSEarthquakes() {
  const [earthquakes, setEarthquakes] = useState<GeoFeature[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await fetch(FEED_URL, { headers: { Accept: 'application/geo+json, application/json' }, cache: 'no-store' });
      if (!response.ok) throw new Error(`USGS respondió HTTP ${response.status}`);
      const json = await response.json() as USGSResponse;
      const features = (json.features ?? [])
        .sort((a, b) => b.properties.time - a.properties.time)
        .map(usgsToGeoFeature)
        .filter((feature): feature is GeoFeature => feature !== null)
        .slice(0, MAX_EVENTS);
      setEarthquakes(features);
      setLastUpdated(new Date());
      setError(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'No se pudo consultar USGS');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchData();
    const timer = window.setInterval(() => void fetchData(), REFRESH_MS);
    return () => window.clearInterval(timer);
  }, [fetchData]);

  return { earthquakes, loading, lastUpdated, error, refetch: fetchData, feedUrl: FEED_URL };
}
