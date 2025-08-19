'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

interface CareersSceneProps {
  className?: string;
}

export function CareersScene({ className }: CareersSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xddeeff);
    scene.fog = new THREE.Fog(0xddeeff, 15, 40);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 5, 12);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);
    
    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 5;
    controls.maxDistance = 25;
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 1.5);
    dirLight.position.set(10, 20, 5);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    // Ground
    const groundGeo = new THREE.PlaneGeometry(50, 50);
    const groundMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0.1 });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    // "Stairway to Success"
    const stepsGroup = new THREE.Group();
    const stepMat = new THREE.MeshStandardMaterial({ color: 0xFFB347, metalness: 0.3, roughness: 0.5 });
    const stepHeight = 0.5;
    const stepCount = 10;

    for (let i = 0; i < stepCount; i++) {
        const stepGeo = new THREE.BoxGeometry(4 - i*0.2, stepHeight, 1.5);
        const step = new THREE.Mesh(stepGeo, stepMat);
        step.position.set(0, i * stepHeight + stepHeight / 2, -i * 1.2);
        step.castShadow = true;
        step.receiveShadow = true;
        stepsGroup.add(step);
    }
    stepsGroup.position.y = -0.25;
    scene.add(stepsGroup);

    // Floating "Opportunity" spheres
    const oppoMat = new THREE.MeshStandardMaterial({
        color: 0xFFDA63,
        emissive: 0xffcc00,
        emissiveIntensity: 0.2,
        roughness: 0.1,
        metalness: 0.9
    });
    const opportunities = new THREE.Group();
    for (let i = 0; i < 15; i++) {
        const oppoGeo = new THREE.SphereGeometry(Math.random() * 0.3 + 0.15, 32, 32);
        const oppo = new THREE.Mesh(oppoGeo, oppoMat);
        oppo.position.set(
            (Math.random() - 0.5) * 20,
            Math.random() * 8 + 2,
            (Math.random() - 0.5) * 20
        );
        oppo.castShadow = true;
        (oppo as any).userData.initialY = oppo.position.y;
        opportunities.add(oppo);
    }
    scene.add(opportunities);

    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      controls.update();

      stepsGroup.rotation.y = Math.sin(elapsedTime * 0.1) * 0.2;

      opportunities.children.forEach(oppo => {
        oppo.position.y = (oppo as any).userData.initialY + Math.sin(elapsedTime * 0.5 + oppo.position.x) * 1.5;
        oppo.rotation.y += 0.01;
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
