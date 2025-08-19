'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';

interface CollectionSceneProps {
  className?: string;
  sceneType: string;
}

export function CollectionScene({ className, sceneType }: CollectionSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const sceneConfig = useMemo(() => {
    switch(sceneType) {
      case 'night':
        return {
          bgColor: 0x050528,
          fogColor: 0x050528,
          mainColor: 0xff6600,
          accentColor: 0xffff00
        };
      case 'healthy':
        return {
          bgColor: 0xdbf3e4,
          fogColor: 0xdbf3e4,
          mainColor: 0x55d483,
          accentColor: 0xf9ffb3
        };
      case 'dessert':
        return {
          bgColor: 0xfff0f5,
          fogColor: 0xfff0f5,
          mainColor: 0x8b4513,
          accentColor: 0xffc0cb
        };
      case 'party':
        return {
          bgColor: 0x222222,
          fogColor: 0x222222,
          mainColor: 0xff00ff,
          accentColor: 0x00ffff
        };
      case 'breakfast':
        return {
          bgColor: 0xfff5e6,
          fogColor: 0xfff5e6,
          mainColor: 0xffa500,
          accentColor: 0xffdab9
        };
      case 'global':
        return {
          bgColor: 0xe6f7ff,
          fogColor: 0xe6f7ff,
          mainColor: 0x1e90ff,
          accentColor: 0xffd700
        };
      case 'family':
          return {
          bgColor: 0xfdf5e6,
          fogColor: 0xfdf5e6,
          mainColor: 0xd2691e,
          accentColor: 0xffebcd
        };
      case 'budget':
        return {
          bgColor: 0xf5f5f5,
          fogColor: 0xf5f5f5,
          mainColor: 0x4caf50,
          accentColor: 0xffc107
        };
      default:
        return {
          bgColor: 0xf0f0f0,
          fogColor: 0xf0f0f0,
          mainColor: 0xFFDA63,
          accentColor: 0xFFB347
        };
    }
  }, [sceneType]);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(sceneConfig.bgColor);
    scene.fog = new THREE.FogExp2(sceneConfig.fogColor, 0.05);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 100);
    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    currentMount.appendChild(renderer.domElement);
    
    // Lighting
    const pointLight = new THREE.PointLight(0xffffff, 2, 50);
    pointLight.position.set(0, 5, 5);
    scene.add(pointLight);
    const ambientLight = new THREE.AmbientLight(sceneConfig.bgColor, 0.5);
    scene.add(ambientLight);

    // Objects
    const group = new THREE.Group();
    const mainMat = new THREE.MeshStandardMaterial({ color: sceneConfig.mainColor, roughness: 0.4, metalness: 0.2 });
    const accentMat = new THREE.MeshStandardMaterial({ color: sceneConfig.accentColor, roughness: 0.2, metalness: 0.5 });
    
    const geometries = [
        new THREE.BoxGeometry(1, 1, 1),
        new THREE.SphereGeometry(0.7, 32, 32),
        new THREE.ConeGeometry(0.7, 1.5, 32),
        new THREE.TorusGeometry(0.5, 0.2, 16, 100),
        new THREE.IcosahedronGeometry(0.8, 0),
    ];

    for (let i = 0; i < 50; i++) {
        const geo = geometries[Math.floor(Math.random() * geometries.length)];
        const mat = Math.random() > 0.3 ? mainMat : accentMat;
        const mesh = new THREE.Mesh(geo, mat);
        
        mesh.position.set(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
        );

        mesh.rotation.set(
            Math.random() * Math.PI,
            Math.random() * Math.PI,
            Math.random() * Math.PI
        );
        
        const scale = Math.random() * 0.5 + 0.2;
        mesh.scale.set(scale, scale, scale);
        
        group.add(mesh);
    }
    scene.add(group);

    // Mouse movement
    let mouseX = 0, mouseY = 0;
    const onDocumentMouseMove = (event: MouseEvent) => {
        mouseX = ( event.clientX - window.innerWidth / 2 ) / 500;
        mouseY = ( event.clientY - window.innerHeight / 2 ) / 500;
    }
    document.addEventListener('mousemove', onDocumentMouseMove);
    
    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();

      camera.position.x += ( mouseX - camera.position.x ) * .05;
      camera.position.y += ( - mouseY - camera.position.y ) * .05;
      camera.lookAt( scene.position );

      group.rotation.y += delta * 0.1;
      group.rotation.x += delta * 0.05;
      
      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
        if(currentMount) {
            const width = currentMount.clientWidth;
            const height = currentMount.clientHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
        }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('mousemove', onDocumentMouseMove);
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, [sceneConfig]);

  return <div ref={mountRef} className={className} />;
}
