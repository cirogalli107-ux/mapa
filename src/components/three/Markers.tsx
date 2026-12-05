import { useRef, useMemo, useLayoutEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { latLonToVector3 } from './geoUtils';
import { GeoFeature } from '../../data/geoData';

const EARTH_RADIUS = 2;
const MARKER_OFFSET = 0.01;
const MARKER_RADIUS = EARTH_RADIUS + MARKER_OFFSET;
const MARKER_HEIGHT = 0.06;

type MarkerProps = {
  feature: GeoFeature;
  color: string;
  onClick: (feature: GeoFeature) => void;
  isSelected: boolean;
};

function Marker({ feature, color, onClick, isSelected }: MarkerProps) {
  const ringRef = useRef<THREE.Mesh>(null);
  const position = useMemo(
    () => latLonToVector3(feature.lat, feature.lon, MARKER_RADIUS),
    [feature.lat, feature.lon]
  );

  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.elapsedTime;
      const scale = 1 + Math.sin(t * 3) * 0.3;
      ringRef.current.scale.setScalar(scale);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.6 - Math.sin(t * 3) * 0.3;
    }
  });

  const orientation = useMemo(() => {
    const normal = position.clone().normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const quaternion = new THREE.Quaternion().setFromUnitVectors(up, normal);
    return quaternion;
  }, [position]);

  return (
    <group
      position={position}
      quaternion={orientation}
      onClick={(e) => {
        e.stopPropagation();
        onClick(feature);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
      renderOrder={10}
    >
      <mesh>
        <cylinderGeometry args={[0.01, 0.01, MARKER_HEIGHT, 8]} />
        <meshBasicMaterial color={color} depthTest={true} />
      </mesh>
      <mesh position={[0, MARKER_HEIGHT / 2 + 0.015, 0]}>
        <sphereGeometry args={[0.02, 16, 16]} />
        <meshBasicMaterial color={color} depthTest={true} />
      </mesh>
      <mesh ref={ringRef} position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.025, 0.04, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} side={THREE.DoubleSide} depthTest={true} />
      </mesh>
      {isSelected && (
        <mesh position={[0, MARKER_HEIGHT / 2 + 0.015, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.3} depthTest={true} />
        </mesh>
      )}
    </group>
  );
}

type MarkersProps = {
  features: GeoFeature[];
  color: string;
  onMarkerClick: (feature: GeoFeature) => void;
  selectedId: string | null;
};

export function Markers({ features, color, onMarkerClick, selectedId }: MarkersProps) {
  return (
    <group>
      {features.map((f) => (
        <Marker
          key={f.id}
          feature={f}
          color={color}
          onClick={onMarkerClick}
          isSelected={selectedId === f.id}
        />
      ))}
    </group>
  );
}

/** Instanced rendering keeps the live global earthquake layer responsive with hundreds/thousands of points. */
export function LiveEarthquakeMarkers({ features, color, onMarkerClick, selectedId }: MarkersProps) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geometry = useMemo(() => new THREE.SphereGeometry(0.018, 10, 10), []);
  const material = useMemo(() => new THREE.MeshBasicMaterial({ color, toneMapped: false }), [color]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    features.forEach((feature, index) => {
      const position = latLonToVector3(feature.lat, feature.lon, EARTH_RADIUS + 0.018);
      const magnitude = Number(feature.classification.match(/[\d.]+/)?.[0] ?? 1);
      const size = 0.75 + Math.min(Math.max(magnitude, 0), 8) * 0.12;
      dummy.position.copy(position);
      dummy.scale.setScalar(feature.id === selectedId ? size * 1.8 : size);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
      mesh.setColorAt(index, feature.id === selectedId ? new THREE.Color('#fff4cf') : new THREE.Color(color));
    });
    mesh.count = features.length;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [features, color, selectedId, dummy]);

  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, features.length]}
      frustumCulled={false}
      onClick={(event) => {
        event.stopPropagation();
        if (event.instanceId !== undefined) onMarkerClick(features[event.instanceId]);
      }}
      onPointerOver={(event) => { event.stopPropagation(); document.body.style.cursor = 'pointer'; }}
      onPointerOut={() => { document.body.style.cursor = 'auto'; }}
    />
  );
}
