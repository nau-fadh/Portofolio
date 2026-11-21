'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

const THEME_PALETTES = {
  dark: {
    primary: 0x4cc9f0,
    secondary: 0x4361ee,
    accent: 0xff006e,
    wireOpacity: 0.32,
    coreOpacity: 0.14,
  },
  light: {
    primary: 0x0077b6,
    secondary: 0x0096c7,
    accent: 0xff006e,
    wireOpacity: 0.26,
    coreOpacity: 0.1,
  },
  ocean: {
    primary: 0x06d6a0,
    secondary: 0x118ab2,
    accent: 0xffd166,
    wireOpacity: 0.34,
    coreOpacity: 0.15,
  },
};

export const ThreeHeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  // Keep ref synced for live color updates inside requestAnimationFrame
  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const pal = THEME_PALETTES[themeRef.current] || THEME_PALETTES.dark;

    // Master sculpture group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Outer Faceted Wireframe Icosahedron
    const icoGeo = new THREE.IcosahedronGeometry(2.25, 1);
    const icoEdges = new THREE.EdgesGeometry(icoGeo);
    const icoLineMat = new THREE.LineBasicMaterial({
      color: pal.primary,
      transparent: true,
      opacity: pal.wireOpacity,
    });
    const icoWire = new THREE.LineSegments(icoEdges, icoLineMat);
    rootGroup.add(icoWire);

    // 2. Inner Translucent Core Octahedron
    const coreGeo = new THREE.OctahedronGeometry(1.35, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: pal.secondary,
      wireframe: false,
      transparent: true,
      opacity: pal.coreOpacity,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    rootGroup.add(coreMesh);

    const coreEdges = new THREE.EdgesGeometry(coreGeo);
    const coreEdgeMat = new THREE.LineBasicMaterial({
      color: pal.accent,
      transparent: true,
      opacity: 0.45,
    });
    const coreEdgeLines = new THREE.LineSegments(coreEdges, coreEdgeMat);
    coreMesh.add(coreEdgeLines);

    // 3. Gyroscopic Architectural Orbital Rings
    const ring1Geo = new THREE.TorusGeometry(2.85, 0.012, 16, 120);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: pal.primary,
      transparent: true,
      opacity: 0.38,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.6;
    ring1.rotation.y = Math.PI / 8;
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.25, 0.01, 16, 120);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: pal.secondary,
      transparent: true,
      opacity: 0.25,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = -Math.PI / 3.2;
    ring2.rotation.y = -Math.PI / 5;
    rootGroup.add(ring2);

    // 4. Orbital Spatial Nodes (Particle Lattice)
    const particleCount = 180;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.6 + ((i * 17) % 100) * 0.022;
      const theta = i * 2.39996; // Golden angle distribution
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: pal.primary,
      size: 0.045,
      transparent: true,
      opacity: 0.65,
    });
    const particleSystem = new THREE.Points(particleGeo, particleMat);
    rootGroup.add(particleSystem);

    // Mouse & Scroll interaction state
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let scrollOffset = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollOffset = window.scrollY * 0.0015;
    };

    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth || window.innerWidth;
      const newH = container.clientHeight || window.innerHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize);

    let animId: number;
    let activeTheme = themeRef.current;

    const animate = (time: number) => {
      const t = time * 0.001;

      // Live theme sync without re-mounting WebGL context
      if (activeTheme !== themeRef.current) {
        activeTheme = themeRef.current;
        const nextPal = THEME_PALETTES[activeTheme] || THEME_PALETTES.dark;
        icoLineMat.color.setHex(nextPal.primary);
        icoLineMat.opacity = nextPal.wireOpacity;
        coreMat.color.setHex(nextPal.secondary);
        coreMat.opacity = nextPal.coreOpacity;
        coreEdgeMat.color.setHex(nextPal.accent);
        ring1Mat.color.setHex(nextPal.primary);
        ring2Mat.color.setHex(nextPal.secondary);
        particleMat.color.setHex(nextPal.primary);
      }

      currentMouseX += (targetMouseX - currentMouseX) * 0.05;
      currentMouseY += (targetMouseY - currentMouseY) * 0.05;

      rootGroup.rotation.y = t * 0.16 + currentMouseX * 0.55 + scrollOffset;
      rootGroup.rotation.x = Math.sin(t * 0.3) * 0.12 + currentMouseY * 0.4;

      coreMesh.rotation.y = -t * 0.45;
      coreMesh.rotation.z = t * 0.25;

      ring1.rotation.z = t * 0.35;
      ring2.rotation.z = -t * 0.25;

      const pulse = 1 + Math.sin(t * 1.8) * 0.035;
      icoWire.scale.set(pulse, pulse, pulse);

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      icoGeo.dispose();
      icoEdges.dispose();
      icoLineMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      coreEdges.dispose();
      coreEdgeMat.dispose();
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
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
