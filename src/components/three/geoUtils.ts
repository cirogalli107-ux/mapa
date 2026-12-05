import * as THREE from 'three';
import { useMemo } from 'react';

export function latLonToVector3(lat: number, lon: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  const x = -radius * Math.sin(phi) * Math.cos(theta);
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export function createAtmosphereGeometry(radius: number): THREE.BufferGeometry {
  const geometry = new THREE.SphereGeometry(radius, 64, 64);
  return geometry;
}

export function useMarkersPositions(features: { lat: number; lon: number }[], radius: number): Float32Array {
  return useMemo(() => {
    const positions = new Float32Array(features.length * 3);
    features.forEach((f, i) => {
      const v = latLonToVector3(f.lat, f.lon, radius);
      positions[i * 3] = v.x;
      positions[i * 3 + 1] = v.y;
      positions[i * 3 + 2] = v.z;
    });
    return positions;
  }, [features, radius]);
}
