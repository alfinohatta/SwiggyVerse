'use client';

import { useEffect, useRef, useMemo, Suspense } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

interface ServiceSceneProps {
  className?: string;
  serviceType: 'Swiggy Food' | 'Swiggy Instamart' | 'Swiggy Dineout' | 'Swiggy Genie';
}

const serviceConfig = {
    'Swiggy Food': {
        model: '/models/burger.glb',
        scale: 0.8,
        bgColor: 0xfff8e1,
        mainLight: 0xffca28,
    },
    'Swiggy Instamart': {
        model: '/models/grocery-bag.glb',
        scale: 0.6,
        bgColor: 0xe8f5e9,
        mainLight: 0x66bb6a,
    },
    'Swiggy Dineout': {
        model: '/models/restaurant.glb',
        scale: 0.5,
        bgColor: 0xf3e5f5,
        mainLight: 0xab47bc,
    },
    'Swiggy Genie': {
        model: '/models/delivery-scooter.glb',
        scale: 0.7,
        bgColor: 0xe3f2fd,
        mainLight: 0x42a5f5,
    }
}

export function ServiceScene({ className, serviceType }: ServiceSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;
    const currentMount = mountRef.current;
    const config = serviceConfig[serviceType];

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(config.bgColor);
    scene.fog = new THREE.Fog(config.bgColor, 5, 20);

    // Camera
    const camera = new THREE.PerspectiveCamera(50, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 1.5, 8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    currentMount.appendChild(renderer.domElement);
    
    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.0);
    keyLight.position.set(-5, 5, 5);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(config.mainLight, 0.8);
    fillLight.position.set(5, 2, 3);
    scene.add(fillLight);
    const backLight = new THREE.DirectionalLight(0xffffff, 0.5);
    backLight.position.set(0, -5, -5);
    scene.add(backLight);

    // Ground
    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(4, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8, metalness: 0.2 })
    );
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    
    // Model loading
    const loader = new GLTFLoader();
    let model: THREE.Group | null = null;
    loader.load(config.model, (gltf) => {
        model = gltf.scene;
        model.scale.set(config.scale, config.scale, config.scale);
        model.position.y = 1;
        model.traverse(c => {
            if((c as THREE.Mesh).isMesh) {
                c.castShadow = true;
            }
        });
        scene.add(model);
    }, undefined, (error) => {
        console.error(`An error happened loading ${config.model}`, error);
    });

    const clock = new THREE.Clock();

    const animate = () => {
      requestAnimationFrame(animate);
      const delta = clock.getDelta();
      
      if (model) {
          model.rotation.y += delta * 0.3;
          model.position.y = 1 + Math.sin(clock.getElapsedTime() * 1.5) * 0.1;
      }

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
  }, [serviceType]);

  return <div ref={mountRef} className={className} />;
}
