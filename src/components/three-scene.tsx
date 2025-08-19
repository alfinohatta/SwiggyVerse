'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeSceneProps {
  className?: string;
}

export function ThreeScene({ className }: ThreeSceneProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    const currentMount = mountRef.current;

    // Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf2f0e6);
    scene.fog = new THREE.Fog(0xf2f0e6, 10, 30);

    // Camera
    const camera = new THREE.PerspectiveCamera(75, currentMount.clientWidth / currentMount.clientHeight, 0.1, 1000);
    camera.position.set(0, 2, 8);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(currentMount.clientWidth, currentMount.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    currentMount.appendChild(renderer.domElement);
    
    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
    directionalLight.position.set(15, 25, 20);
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
    const groundGeo = new THREE.PlaneGeometry(30, 30);
    const groundMat = new THREE.ShadowMaterial();
    groundMat.opacity = 0.2;
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -1;
    ground.receiveShadow = true;
    scene.add(ground);

    const grid = new THREE.GridHelper(30, 30, 0xcccccc, 0xcccccc);
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.2;
    grid.position.y = -1;
    scene.add(grid);


    // Objects
    const group = new THREE.Group();
    const floatingObjects = new THREE.Group();
    const mainBuildingMat = new THREE.MeshStandardMaterial({ color: 0xFFDA63, metalness: 0.1, roughness: 0.6 });
    
    for (let i = 0; i < 40; i++) {
        const h = Math.random() * 4 + 1;
        const buildingGeo = new THREE.BoxGeometry(
            Math.random() * 0.8 + 0.4,
            h,
            Math.random() * 0.8 + 0.4
        );
        const building = new THREE.Mesh(buildingGeo, mainBuildingMat);
        building.position.set(
            (Math.random() - 0.5) * 20,
            h / 2 - 1,
            (Math.random() - 0.5) * 20
        );
        building.castShadow = true;
        building.receiveShadow = true;
        group.add(building);
    }
    
    const accentBuildingMat = new THREE.MeshStandardMaterial({ color: 0xFFB347, metalness: 0.2, roughness: 0.4 });
    const accentGeo = new THREE.IcosahedronGeometry(0.3, 0);
    for (let i = 0; i < 25; i++) {
        const accentMesh = new THREE.Mesh(accentGeo, accentBuildingMat);
        accentMesh.position.set(
             (Math.random() - 0.5) * 20,
             Math.random() * 3 + 1,
             (Math.random() - 0.5) * 20
        );
        accentMesh.castShadow = true;
        (accentMesh as any).userData.initialY = accentMesh.position.y;
        floatingObjects.add(accentMesh);
    }

    scene.add(group);
    scene.add(floatingObjects);
    
    // Mouse movement
    let mouseX = 0, mouseY = 0;
    const onDocumentMouseMove = (event: MouseEvent) => {
        mouseX = ( event.clientX - window.innerWidth / 2 ) / 200;
        mouseY = ( event.clientY - window.innerHeight / 2 ) / 200;
    }
    document.addEventListener('mousemove', onDocumentMouseMove);
    
    const clock = new THREE.Clock();
    
    const animate = () => {
      requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      camera.position.x += ( mouseX - camera.position.x ) * .05;
      camera.position.y += ( - mouseY + 1 - camera.position.y ) * .05;
      camera.lookAt( scene.position );

      group.rotation.y += 0.0005;

      floatingObjects.children.forEach(obj => {
        obj.rotation.y += 0.005;
        obj.rotation.x += 0.005;
        obj.position.y = (obj as any).userData.initialY + Math.sin(elapsedTime + obj.position.x) * 0.5;
      });
      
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
  }, []);

  return <div ref={mountRef} className={className} />;
}
