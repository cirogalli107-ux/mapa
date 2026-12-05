import { useRef, useMemo } from 'react';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

const EARTH_RADIUS = 2;
const CLOUD_RADIUS = 2.015;
const ATMO_RADIUS = 2.18;

function EarthMesh({ dayNight }: { dayNight: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const textures = useTexture({
    map: 'https://assets.science.nasa.gov/content/dam/science/esd/eo/images/bmng/bmng-base/january/world.200401.3x5400x2700.jpg',
    normalMap: 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_normal_2048.jpg',
    specularMap: 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg',
  });

  useMemo(() => {
    textures.map.colorSpace = THREE.SRGBColorSpace;
    textures.normalMap.colorSpace = THREE.NoColorSpace;
    textures.specularMap.colorSpace = THREE.NoColorSpace;
    Object.values(textures).forEach((texture) => { texture.anisotropy = 8; });
  }, [textures]);

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      <sphereGeometry args={[EARTH_RADIUS, 256, 256]} />
      <meshPhongMaterial
        map={textures.map}
        normalMap={textures.normalMap}
        specularMap={textures.specularMap}
        shininess={dayNight ? 18 : 10}
        emissive={dayNight ? new THREE.Color(0x112244) : new THREE.Color(0x000000)}
        emissiveIntensity={dayNight ? 0.12 : 0}
        emissiveMap={dayNight ? textures.map : undefined}
      />
    </mesh>
  );
}

function CloudsMesh() {
  const cloudTexture = useTexture(
    'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_clouds_1024.png'
  );
  cloudTexture.colorSpace = THREE.SRGBColorSpace;

  return (
    <mesh>
      <sphereGeometry args={[CLOUD_RADIUS, 160, 160]} />
      <meshPhongMaterial
        map={cloudTexture}
        transparent
        opacity={0.28}
        depthWrite={false}
      />
    </mesh>
  );
}

function AtmosphereGlow() {
  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        glowColor: { value: new THREE.Color(0x4488ff) },
      },
      vertexShader: `
        varying vec3 vNormal;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 glowColor;
        varying vec3 vNormal;
        void main() {
          float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
          gl_FragColor = vec4(glowColor, 1.0) * intensity;
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
    });
  }, []);

  return (
    <mesh>
      <sphereGeometry args={[ATMO_RADIUS, 128, 128]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export function Earth({ showClouds, showAtmosphere, dayNight }: {
  showClouds: boolean;
  showAtmosphere: boolean;
  dayNight: boolean;
}) {
  return (
    <group>
      <EarthMesh dayNight={dayNight} />
      {showClouds && <CloudsMesh />}
    </group>
  );
}

export function Atmosphere({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return <AtmosphereGlow />;
}

export { EARTH_RADIUS };
