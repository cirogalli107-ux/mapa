import { useRef, useMemo, forwardRef, useImperativeHandle } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Earth, Atmosphere, EARTH_RADIUS } from './Earth';
import { Markers, LiveEarthquakeMarkers } from './Markers';
import { TectonicLines } from './TectonicLines';
import { GeoFeature, VOLCANOES, MOUNTAINS, FORMATIONS } from '../../data/geoData';
import { latLonToVector3 } from './geoUtils';

const LAYER_COLORS: Record<string, string> = {
  volcano: '#ff4444',
  earthquake: '#ffaa00',
  mountain: '#00ff66',
  formation: '#44aaff',
};

type SceneProps = {
  layers: Record<string, boolean>;
  autoRotate: boolean;
  showClouds: boolean;
  showAtmosphere: boolean;
  dayNight: boolean;
  onMarkerClick: (feature: GeoFeature) => void;
  selectedId: string | null;
  liveEarthquakes: GeoFeature[];
  resetSignal: number;
  focusTarget: { lat: number; lon: number } | null;
  zoomSignal: number;
  zoomDirection: 'in' | 'out';
  onCameraUpdate: (distance: number, lat: number, lon: number) => void;
};

type RotatingEarthProps = {
  autoRotate: boolean;
  showClouds: boolean;
  dayNight: boolean;
  layers: Record<string, boolean>;
  onMarkerClick: (feature: GeoFeature) => void;
  selectedId: string | null;
  liveEarthquakes: GeoFeature[];
};

const RotatingEarth = forwardRef<THREE.Group, RotatingEarthProps>(function RotatingEarth(
  { autoRotate, showClouds, dayNight, layers, onMarkerClick, selectedId, liveEarthquakes },
  ref
) {
  const groupRef = useRef<THREE.Group>(null);
  const rotationRef = useRef(0);

  useFrame((_, delta) => {
    if (groupRef.current) {
      if (autoRotate) {
        rotationRef.current += delta * 0.05;
        groupRef.current.rotation.y = rotationRef.current;
      }
    }
  });

  useImperativeHandle(ref, () => groupRef.current!, []);

  return (
    <group ref={groupRef}>
      <Earth showClouds={showClouds} showAtmosphere={false} dayNight={dayNight} />

      <TectonicLines visible={layers.plates} />

      {layers.volcano && (
        <Markers features={VOLCANOES} color={LAYER_COLORS.volcano} onMarkerClick={onMarkerClick} selectedId={selectedId} />
      )}
      {layers.earthquake && (
        <LiveEarthquakeMarkers features={liveEarthquakes} color={LAYER_COLORS.earthquake} onMarkerClick={onMarkerClick} selectedId={selectedId} />
      )}
      {layers.mountain && (
        <Markers features={MOUNTAINS} color={LAYER_COLORS.mountain} onMarkerClick={onMarkerClick} selectedId={selectedId} />
      )}
      {layers.formation && (
        <Markers features={FORMATIONS} color={LAYER_COLORS.formation} onMarkerClick={onMarkerClick} selectedId={selectedId} />
      )}
    </group>
  );
});

function CameraController({
  resetSignal,
  focusTarget,
  zoomSignal,
  zoomDirection,
  controlsRef,
  onCameraUpdate,
  earthGroupRef,
}: {
  resetSignal: number;
  focusTarget: { lat: number; lon: number } | null;
  zoomSignal: number;
  zoomDirection: 'in' | 'out';
  controlsRef: React.MutableRefObject<OrbitControlsImpl | null>;
  onCameraUpdate: (distance: number, lat: number, lon: number) => void;
  earthGroupRef: React.MutableRefObject<THREE.Group | null>;
}) {
  const hasReset = useRef(0);
  const hasZoomed = useRef(0);
  const targetPos = useRef<THREE.Vector3 | null>(null);
  const lastFocusKey = useRef<string | null>(null);
  const { camera } = useThree();

  useFrame(() => {
    if (hasReset.current < resetSignal) {
      targetPos.current = new THREE.Vector3(0, 0, 6);
      hasReset.current = resetSignal;
    }

    if (hasZoomed.current < zoomSignal) {
      const dir = camera.position.clone().normalize();
      const currentDist = camera.position.length();
      const newDist = zoomDirection === 'in' ? Math.max(3, currentDist - 1.2) : Math.min(15, currentDist + 1.2);
      targetPos.current = dir.multiplyScalar(newDist);
      hasZoomed.current = zoomSignal;
    }

    const focusKey = focusTarget ? `${focusTarget.lat.toFixed(5)},${focusTarget.lon.toFixed(5)}` : null;
    if (focusKey && focusKey !== lastFocusKey.current) {
      lastFocusKey.current = focusKey;
      const earthYRot = earthGroupRef.current?.rotation.y ?? 0;
      const worldPos = latLonToVector3(focusTarget.lat, focusTarget.lon, EARTH_RADIUS);
      worldPos.applyAxisAngle(new THREE.Vector3(0, 1, 0), earthYRot);
      const cameraDir = worldPos.clone().normalize();
      const newPos = cameraDir.multiplyScalar(3.2);
      targetPos.current = newPos;
    } else if (!focusKey) {
      lastFocusKey.current = null;
    }

    if (targetPos.current) {
      camera.position.lerp(targetPos.current, 0.06);
      if (controlsRef.current) {
        controlsRef.current.target.set(0, 0, 0);
        controlsRef.current.update();
      }
      if (camera.position.distanceTo(targetPos.current) < 0.03) {
        targetPos.current = null;
      }
    }

    const dist = camera.position.length();
    const dir = camera.position.clone().normalize();
    const lat = 90 - (Math.acos(dir.y) * 180) / Math.PI;
    const lon = (Math.atan2(dir.z, -dir.x) * 180) / Math.PI - 180;
    const normalizedLon = lon > 180 ? lon - 360 : lon < -180 ? lon + 360 : lon;
    onCameraUpdate(dist, lat, normalizedLon);
  });

  return null;
}

function Scene({
  layers,
  autoRotate,
  showClouds,
  showAtmosphere,
  dayNight,
  onMarkerClick,
  selectedId,
  liveEarthquakes,
  resetSignal,
  focusTarget,
  zoomSignal,
  zoomDirection,
  onCameraUpdate,
}: SceneProps) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const earthGroupRef = useRef<THREE.Group>(null);

  return (
    <>
      <ambientLight intensity={0.12} />
      <directionalLight position={[5, 3, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-5, -2, -5]} intensity={0.25} color="#4488ff" />

      <Stars radius={300} depth={90} count={9000} factor={4.5} saturation={0} fade speed={0.35} />

      <RotatingEarth
        ref={earthGroupRef as any}
        autoRotate={autoRotate}
        showClouds={showClouds}
        dayNight={dayNight}
        layers={layers}
        onMarkerClick={onMarkerClick}
        selectedId={selectedId}
        liveEarthquakes={liveEarthquakes}
      />

      <Atmosphere visible={showAtmosphere} />

      <CameraController
        resetSignal={resetSignal}
        focusTarget={focusTarget}
        zoomSignal={zoomSignal}
        zoomDirection={zoomDirection}
        controlsRef={controlsRef}
        onCameraUpdate={onCameraUpdate}
        earthGroupRef={earthGroupRef}
      />

      <OrbitControls
        ref={controlsRef as any}
        enablePan={false}
        minDistance={2.8}
        maxDistance={15}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        enableDamping
        dampingFactor={0.08}
      />
    </>
  );
}

type GlobeCanvasProps = {
  layers: Record<string, boolean>;
  autoRotate: boolean;
  showClouds: boolean;
  showAtmosphere: boolean;
  dayNight: boolean;
  onMarkerClick: (feature: GeoFeature) => void;
  selectedId: string | null;
  liveEarthquakes: GeoFeature[];
  resetSignal: number;
  focusTarget: { lat: number; lon: number } | null;
  zoomSignal: number;
  zoomDirection: 'in' | 'out';
  onCameraUpdate: (distance: number, lat: number, lon: number) => void;
};

export function GlobeCanvas(props: GlobeCanvasProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 1000 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.75]}
      style={{ width: '100%', height: '100%', background: '#000000' }}
    >
      <Scene {...props} />
    </Canvas>
  );
}
