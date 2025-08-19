'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface AboutSceneProps {
  className?: string;
}

export function AboutScene({ className }: AboutSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2f0e6);
    scene.fog = new THREE.Fog(0xf2f0e6, 20, 50);

    // Camera
    const camera = new THREE.PerspectiveCamera(60, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(5, 10, 15);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    currentMount.appendChild(renderer.domElement);
    
    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 5;
    controls.maxDistance = 30;
    controls.maxPolarAngle = Math.PI / 2.2;
    controls.target.set(0, 2, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
    directionalLight.position.set(-15, 25, 20);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 60;
    directionalLight.shadow.camera.left = -20;
    directionalLight.shadow.camera.right = 20;
    directionalLight.shadow.camera.top = 20;
    directionalLight.shadow.camera.bottom = -20;
    scene.add(directionalLight);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(50, 50);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0xe2e0d6, roughness: 0.8, metalness: 0.2 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // Main Structure (Logo-like)
    const structureGroup = new THREE.Group();
    const mainMat = new THREE.MeshStandardMaterial({ color: 0xFFB347, roughness: 0.3, metalness: 0.5 });
    
    const baseGeo = new THREE.CylinderGeometry(2, 2.5, 0.5, 32);
    const base = new THREE.Mesh(baseGeo, mainMat);
    base.castShadow = true;
    base.receiveShadow = true;
    structureGroup.add(base);

    const pillarGeo = new THREE.CylinderGeometry(0.5, 0.4, 6, 16);
    const pillar = new THREE.Mesh(pillarGeo, mainMat);
    pillar.position.y = 3.25;
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    structureGroup.add(pillar);
    
    const topGeo = new THREE.TorusGeometry(1.5, 0.3, 16, 100);
    const top = new THREE.Mesh(topGeo, mainMat);
    top.position.y = 6.5;
    top.rotation.x = Math.PI/2;
    top.castShadow = true;
    top.receiveShadow = true;
    structureGroup.add(top);
    
    structureGroup.position.y = 0.25;
    scene.add(structureGroup);

    // Floating Particles
    const particleMat = new THREE.MeshStandardMaterial({ color: 0xFFDA63, emissive: 0xFFDA63, emissiveIntensity: 0.3, metalness: 0.8, roughness: 0.2 });
    const particleGeo = new THREE.SphereGeometry(0.1, 16, 16);
    const particles = new THREE.Group();
    for (let i = 0; i < 50; i++) {
        const particle = new THREE.Mesh(particleGeo, particleMat);
        particle.position.set(
            (Math.random() - 0.5) * 25,
            Math.random() * 10 + 1,
            (Math.random() - 0.5) * 25
        );
        (particle as any).userData.velocity = new THREE.Vector3(0, Math.random() * -0.005 - 0.001, 0);
        particles.add(particle);
    }
    scene.add(particles);

    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      controls.update();

      structureGroup.rotation.y += delta * 0.1;
      
      particles.children.forEach(p => {
          p.position.add((p as any).userData.velocity);
          if (p.position.y < 0) {
              p.position.y = 11;
          }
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
      controls.dispose();
    };
  }, []);

  return <div ref={mountRef} className={className} />;
}
