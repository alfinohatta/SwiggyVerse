'use client';

import { useEffect, useRef, useMemo } from 'react';
import * as THREE from 'three';

interface EventSceneProps {
  className?: string;
  sceneType: 'food' | 'grocery';
}

export function EventScene({ className, sceneType = 'food' }: EventSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  const config = useMemo(() => ({
    food: {
      bgColor: 0xffeadd,
      objColor: 0xff8c00,
      particleColor: 0xffda63
    },
    grocery: {
      bgColor: 0xe6f7ff,
      objColor: 0x4caf50,
      particleColor: 0x81c784
    }
  }[sceneType]), [sceneType]);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;
    const clock = new THREE.Clock();

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.bgColor);
    scene.fog = new THREE.Fog(config.bgColor, 5, 20);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.shadowMap.enabled = true;
    currentMount.appendChild(renderer.domElement);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7.5);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Main Object (confetti popper)
    const popperGroup = new THREE.Group();
    const popperMat = new THREE.MeshStandardMaterial({ color: config.objColor, roughness: 0.5 });
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(0, 1, 2.5, 32), popperMat);
    cone.position.y = -1.25;
    cone.castShadow = true;
    popperGroup.add(cone);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 32), popperMat);
    base.position.y = -2.75;
    base.castShadow = true;
    popperGroup.add(base);
    popperGroup.rotation.z = -Math.PI / 4;
    scene.add(popperGroup);

    // Particles (confetti)
    const particles: THREE.Mesh[] = [];
    const particleGeo = new THREE.PlaneGeometry(0.1, 0.1);
    const particleColors = [config.particleColor, 0xffffff, 0xFFB347, 0xff4500];

    for (let i = 0; i < 200; i++) {
        const particleMat = new THREE.MeshBasicMaterial({ 
            color: particleColors[i % particleColors.length],
            side: THREE.DoubleSide
        });
        const p = new THREE.Mesh(particleGeo, particleMat);
        p.position.set(0, 0, 0);
        p.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        (p as any).userData.velocity = new THREE.Vector3(
            (Math.random() - 0.5) * 4, 
            Math.random() * 5 + 2,
            (Math.random() - 0.5) * 4
        );
        (p as any).userData.rotationSpeed = new THREE.Vector3(
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5,
            (Math.random() - 0.5) * 5
        );
        (p as any).userData.life = 0;
        (p as any).userData.ttl = Math.random() * 2 + 1; // 1 to 3 seconds
        scene.add(p);
        particles.push(p);
    }

    const gravity = new THREE.Vector3(0, -9.8, 0);

    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();

      popperGroup.rotation.y += delta * 0.2;
      popperGroup.position.x = Math.sin(clock.getElapsedTime()) * 0.5;
      
      particles.forEach(p => {
        if ((p as any).userData.life >= (p as any).userData.ttl) {
            p.position.set(0,0,0);
            (p as any).userData.velocity.set(
                (Math.random() - 0.5) * 4, 
                Math.random() * 5 + 2,
                (Math.random() - 0.5) * 4
            );
            (p as any).userData.life = 0;
        }

        (p as any).userData.velocity.add(gravity.clone().multiplyScalar(delta));
        p.position.add((p as any).userData.velocity.clone().multiplyScalar(delta));
        p.rotation.x += (p as any).userData.rotationSpeed.x * delta;
        p.rotation.y += (p as any).userData.rotationSpeed.y * delta;
        p.rotation.z += (p as any).userData.rotationSpeed.z * delta;

        (p as any).userData.life += delta;
      });

      renderer.render(scene, camera);
    };
    animate();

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
      if (currentMount) {
        currentMount.removeChild(renderer.domElement);
      }
    };
  }, [config]);

  return <div ref={mountRef} className={className} />;
}
