'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Lusion-inspired sculptural 3D stage:
 * Floating glossy white, matte obsidian, electric cobalt blue, and cyan-tinted
 * architectural geometric forms inside the dark rounded Hero viewport.
 */
export const ThreeHeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio Lighting (gives the glossy white, cobalt, and obsidian Lusion sculptural feel)
    const ambient = new THREE.AmbientLight(0xdbe4ff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.1);
    keyLight.position.set(6, 7, 8);
    scene.add(keyLight);

    const cobaltLight = new THREE.PointLight(0x1e3bff, 4.2, 22);
    cobaltLight.position.set(-5.5, -2.5, 4.5);
    scene.add(cobaltLight);

    const cyanRimLight = new THREE.PointLight(0x06b6d4, 3.0, 20);
    cyanRimLight.position.set(5.5, 3.5, 2.5);
    scene.add(cyanRimLight);

    const violetBackLight = new THREE.PointLight(0x7c3aed, 2.4, 20);
    violetBackLight.position.set(0, -5, -4);
    scene.add(violetBackLight);

    // Shared sculptural materials
    const matCobalt = new THREE.MeshPhysicalMaterial({
      color: 0x1e3bff,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });

    const matWhite = new THREE.MeshPhysicalMaterial({
      color: 0xf4f5fc,
      roughness: 0.22,
      metalness: 0.08,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
    });

    const matObsidian = new THREE.MeshPhysicalMaterial({
      color: 0x1a1e29,
      roughness: 0.28,
      metalness: 0.65,
      clearcoat: 0.85,
      clearcoatRoughness: 0.18,
    });

    const matCyanGlass = new THREE.MeshPhysicalMaterial({
      color: 0x7be6f2,
      roughness: 0.14,
      metalness: 0.2,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    });

    // Helper to build a Lusion-style rounded 3D Plus / Cross sculpture
    const createPlusSculpture = (
      material: THREE.Material,
      scale = 1
    ): THREE.Group => {
      const group = new THREE.Group();
      const armGeoH = new THREE.BoxGeometry(1.18, 0.34, 0.34);
      const armGeoV = new THREE.BoxGeometry(0.34, 1.18, 0.34);
      const armGeoD = new THREE.BoxGeometry(0.34, 0.34, 1.18);

      group.add(new THREE.Mesh(armGeoH, material));
      group.add(new THREE.Mesh(armGeoV, material));
      group.add(new THREE.Mesh(armGeoD, material));

      // Subtle bevel spheres at arm ends for softer light catch
      const capGeo = new THREE.SphereGeometry(0.165, 16, 16);
      const offsets: [number, number, number][] = [
        [0.58, 0, 0],
        [-0.58, 0, 0],
        [0, 0.58, 0],
        [0, -0.58, 0],
        [0, 0, 0.58],
        [0, 0, -0.58],
      ];
      offsets.forEach(([x, y, z]) => {
        const cap = new THREE.Mesh(capGeo, material);
        cap.position.set(x, y, z);
        group.add(cap);
      });

      group.scale.setScalar(scale);
      return group;
    };

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // Floating sculptural cluster flanking the center ID card
    const sculptures: {
      obj: THREE.Object3D;
      basePos: THREE.Vector3;
      rotSpeed: THREE.Vector3;
      floatPhase: number;
      floatAmp: number;
    }[] = [
      {
        obj: createPlusSculpture(matCobalt, 1.25),
        basePos: new THREE.Vector3(-4.1, 1.15, -0.6),
        rotSpeed: new THREE.Vector3(0.28, 0.36, 0.14),
        floatPhase: 0.2,
        floatAmp: 0.28,
      },
      {
        obj: createPlusSculpture(matWhite, 0.95),
        basePos: new THREE.Vector3(-3.3, -1.65, 0.4),
        rotSpeed: new THREE.Vector3(-0.22, 0.3, 0.25),
        floatPhase: 1.8,
        floatAmp: 0.22,
      },
      {
        obj: createPlusSculpture(matObsidian, 1.15),
        basePos: new THREE.Vector3(3.9, 1.25, -0.2),
        rotSpeed: new THREE.Vector3(0.2, -0.34, 0.18),
        floatPhase: 3.1,
        floatAmp: 0.26,
      },
      {
        obj: createPlusSculpture(matCyanGlass, 0.72),
        basePos: new THREE.Vector3(3.2, -1.6, 0.7),
        rotSpeed: new THREE.Vector3(-0.32, -0.24, 0.3),
        floatPhase: 4.4,
        floatAmp: 0.2,
      },
      {
        obj: createPlusSculpture(matWhite, 0.58),
        basePos: new THREE.Vector3(-1.95, 2.05, -1.8),
        rotSpeed: new THREE.Vector3(0.18, 0.22, -0.26),
        floatPhase: 5.2,
        floatAmp: 0.18,
      },
      {
        obj: createPlusSculpture(matCobalt, 0.62),
        basePos: new THREE.Vector3(2.15, -2.0, -1.5),
        rotSpeed: new THREE.Vector3(-0.18, 0.26, -0.2),
        floatPhase: 2.5,
        floatAmp: 0.2,
      },
    ];

    sculptures.forEach((s) => {
      s.obj.position.copy(s.basePos);
      masterGroup.add(s.obj);
    });

    // Floating sleek torus rings
    const ringGeo = new THREE.TorusGeometry(3.55, 0.018, 16, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x1e3bff,
      transparent: true,
      opacity: 0.32,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.5;
    ring.rotation.y = Math.PI / 10;
    masterGroup.add(ring);

    const ring2Geo = new THREE.TorusGeometry(4.45, 0.012, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x7be6f2,
      transparent: true,
      opacity: 0.2,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.z = Math.PI / 8;
    masterGroup.add(ring2);

    // Subtle spatial stars / light dust
    const count = 130;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 16;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 7 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xdfe7ff,
      size: 0.04,
      transparent: true,
      opacity: 0.55,
    });
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);

    // Mouse parallax + scroll tilt
    let targetMX = 0;
    let targetMY = 0;
    let curMX = 0;
    let curMY = 0;
    let scrollTilt = 0;

    const onMouseMove = (e: MouseEvent) => {
      targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollTilt = window.scrollY * 0.0012;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    let animId: number;
    const animate = (time: number) => {
      const t = time * 0.001;

      curMX += (targetMX - curMX) * 0.05;
      curMY += (targetMY - curMY) * 0.05;

      masterGroup.rotation.y = curMX * 0.24 + scrollTilt * 0.4;
      masterGroup.rotation.x = curMY * 0.14;

      sculptures.forEach((s) => {
        s.obj.rotation.x = t * s.rotSpeed.x;
        s.obj.rotation.y = t * s.rotSpeed.y;
        s.obj.rotation.z = t * s.rotSpeed.z;
        s.obj.position.y =
          s.basePos.y + Math.sin(t * 1.15 + s.floatPhase) * s.floatAmp;
      });

      ring.rotation.z = t * 0.18;
      ring2.rotation.z = -t * 0.12;
      dust.rotation.y = t * 0.03;

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      matCobalt.dispose();
      matWhite.dispose();
      matObsidian.dispose();
      matCyanGlass.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-0 overflow-hidden"
    />
  );
};

export default ThreeHeroScene;
