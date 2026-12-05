import { useMemo } from 'react';
import * as THREE from 'three';
import { latLonToVector3 } from './geoUtils';
import { TECTONIC_BOUNDARIES } from '../../data/geoData';

const EARTH_RADIUS = 2;
const LINE_OFFSET = 0.012;

const BOUNDARY_COLORS: Record<string, string> = {
  convergent: '#ff4444',
  divergent: '#00ff66',
  transform: '#ffaa00',
};

type TectonicLinesProps = {
  visible: boolean;
};

export function TectonicLines({ visible }: TectonicLinesProps) {
  const lines = useMemo(() => {
    return TECTONIC_BOUNDARIES.map((boundary) => {
      const points = boundary.points.map(([lon, lat]) =>
        latLonToVector3(lat, lon, EARTH_RADIUS + LINE_OFFSET)
      );
      const curve = new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.3);
      const curvePoints = curve.getPoints(Math.max(64, points.length * 8));
      const geometry = new THREE.BufferGeometry().setFromPoints(curvePoints);
      const color = BOUNDARY_COLORS[boundary.type] || '#00ff66';
      const material = new THREE.LineBasicMaterial({
        color: new THREE.Color(color),
        transparent: true,
        opacity: 0.85,
        linewidth: 2,
      });
      const line = new THREE.Line(geometry, material);
      line.renderOrder = 5;
      return { line, id: boundary.id };
    });
  }, []);

  if (!visible) return null;

  return (
    <group>
      {lines.map((l) => (
        <primitive key={l.id} object={l.line} />
      ))}
    </group>
  );
}
