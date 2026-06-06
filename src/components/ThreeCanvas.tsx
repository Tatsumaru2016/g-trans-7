/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { audio } from "../utils/audio";

interface ThreeCanvasProps {
  scrollProgress: number; // 0 to 7
  onNodeClick: (nodeName: string) => void;
  onFpsUpdate?: (fps: number) => void;
}

// Spherical to Cartesian Mapping helper
const mapSphereCoords = (lat: number, lon: number, radius: number): THREE.Vector3 => {
  const phi = (lat * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;

  const x = -(radius * Math.cos(phi) * Math.sin(theta));
  const y = radius * Math.sin(phi);
  const z = radius * Math.cos(phi) * Math.cos(theta);

  return new THREE.Vector3(x, y, z);
};

// Major cities for Scene 03
const HUB_CITIES = [
  { name: "Tokyo", lat: 35.6762, lon: 139.6503, color: "#38bdf8" },
  { name: "New York", lat: 40.7128, lon: -74.006, color: "#f43f5e" },
  { name: "London", lat: 51.5074, lon: -0.1278, color: "#10b981" },
  { name: "Paris", lat: 48.8566, lon: 2.3522, color: "#a855f7" },
  { name: "Berlin", lat: 52.52, lon: 13.405, color: "#f59e0b" },
  { name: "Singapore", lat: 1.3521, lon: 103.8198, color: "#06b6d4" },
  { name: "Dubai", lat: 25.2048, lon: 55.2708, color: "#ec4899" },
  { name: "Sydney", lat: -33.8688, lon: 151.2093, color: "#84cc16" },
];

const TRANSLATION_WORDS = [
  { text: "Understanding", color: "#38bdf8" },
  { text: "理解", color: "#60a5fa" },
  { text: "Connection", color: "#10b981" },
  { text: "繋がり", color: "#34d399" },
  { text: "Bonjour", color: "#a855f7" },
  { text: "Conexión", color: "#f43f5e" },
  { text: "Welcome", color: "#f59e0b" },
  { text: "اتصال", color: "#ec4899" },
  { text: "Comprensión", color: "#fb7185" },
  { text: "Verbindung", color: "#84cc16" },
  { text: "Связь", color: "#06b6d4" },
];

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  scrollProgress,
  onNodeClick,
  onFpsUpdate,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(scrollProgress);

  // Sync scrollProgress to ref for the animation loop
  useEffect(() => {
    scrollProgressRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (!containerRef.current) return;

    let width = containerRef.current.clientWidth;
    let height = containerRef.current.clientHeight;

    // --- WebGL Setup ---
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2("#030712", 0.015);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000);
    camera.position.set(0, 0, 12);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor("#030712", 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    containerRef.current.appendChild(renderer.domElement);

    // --- Ambient / Lights ---
    const ambientLight = new THREE.AmbientLight("#0f172a", 1.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight("#38bdf8", 3);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight("#a855f7", 2);
    dirLight2.position.set(-8, -5, -6);
    scene.add(dirLight2);

    // ----------------------------------------------------
    // PROCEDURAL EARTH CONTROLS
    // ----------------------------------------------------
    const isInsideContinent = (nx: number, ny: number): boolean => {
      // Greenland
      if (nx > 0.35 && nx < 0.46 && ny > 0.05 && ny < 0.18) return true;
      // North America
      if (nx > 0.12 && nx < 0.44 && ny > 0.18 && ny < 0.44) {
        if (nx > 0.34 && ny > 0.33) return false; // Gulf
        if (nx < 0.16 && ny > 0.37) return false; // Mexico
        return true;
      }
      // South America
      if (nx > 0.28 && nx < 0.42 && ny >= 0.44 && ny < 0.85) {
        const widthAtY = (0.85 - ny) * 0.35;
        return Math.abs(nx - 0.34) < widthAtY;
      }
      // Eurasia (Europe + Asia)
      if (nx > 0.45 && nx < 0.94 && ny > 0.1 && ny < 0.52) {
        if (nx > 0.74 && ny > 0.45) return false; // Indochina cut
        if (nx > 0.48 && nx < 0.56 && ny > 0.46) return false; // Red sea cutout
        return true;
      }
      // Africa
      if (nx > 0.46 && nx < 0.65 && ny >= 0.43 && ny < 0.76) {
        if (nx > 0.61 && ny > 0.62) return false;
        const widthAtY = (0.76 - ny) * 0.4;
        return nx - 0.46 < widthAtY * 2;
      }
      // Australia
      if (nx > 0.78 && nx < 0.93 && ny > 0.58 && ny < 0.81) {
        return true;
      }
      return false;
    };

    // Synthesize dotted Earth Texture inside canvas
    const createEarthTexture = (): THREE.CanvasTexture => {
      const canvas = document.createElement("canvas");
      canvas.width = 1024;
      canvas.height = 512;
      const ctx = canvas.getContext("2d")!;

      ctx.fillStyle = "#01030a";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw elegant cyber grid
      ctx.strokeStyle = "rgba(0, 168, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let i = 0; i < canvas.width; i += 32) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
      }
      for (let j = 0; j < canvas.height; j += 32) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(canvas.width, j);
        ctx.stroke();
      }

      // Draw continent dot grids
      for (let x = 0; x < canvas.width; x += 4) {
        const nx = x / canvas.width;
        for (let y = 0; y < canvas.height; y += 4) {
          const ny = y / canvas.height;
          if (isInsideContinent(nx, ny)) {
            // Noise variation for tech look
            const intensity = 0.3 + Math.sin(x * 0.15) * 0.3 + Math.cos(y * 0.15) * 0.3;
            ctx.fillStyle = `rgba(0, 190, 255, ${Math.max(0.15, intensity)})`;
            ctx.fillRect(x + 1, y + 1, 1.8, 1.8);
          }
        }
      }

      const texture = new THREE.CanvasTexture(canvas);
      texture.wrapS = THREE.RepeatWrapping;
      texture.wrapT = THREE.ClampToEdgeWrapping;
      return texture;
    };

    // Globe Base Mesh
    const globeRadius = 3.5;
    const earthGeometry = new THREE.SphereGeometry(globeRadius, 64, 48);
    const earthTexture = createEarthTexture();
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
      emissive: "#005a7f",
      emissiveIntensity: 0.85,
      specular: "#e0f2fe",
      shininess: 40,
      transparent: true,
      side: THREE.DoubleSide,
    });
    const globeMesh = new THREE.Mesh(earthGeometry, earthMaterial);
    scene.add(globeMesh);

    // Glowing atmosphere shell
    const atmosphereGeom = new THREE.SphereGeometry(globeRadius * 1.05, 32, 24);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: "#0284c7",
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeom, atmosphereMat);
    globeMesh.add(atmosphereMesh);

    // Inner glowing solid core
    const coreGeom = new THREE.SphereGeometry(globeRadius * 0.98, 32, 24);
    const coreMat = new THREE.MeshBasicMaterial({
      color: "#030712",
      transparent: true,
      opacity: 0.9,
    });
    const coreMesh = new THREE.Mesh(coreGeom, coreMat);
    globeMesh.add(coreMesh);

    // ----------------------------------------------------
    // BACKGROUND STARFIELD
    // ----------------------------------------------------
    const starCount = 3500;
    const starGeometry = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    const starColors = new Float32Array(starCount * 3);

    for (let i = 0; i < starCount; i++) {
      // Golden / Azure colored stars scattered randomly
      const radiusRange = 100 + Math.random() * 200;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      starPositions[i * 3] = radiusRange * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 1] = radiusRange * Math.cos(phi);
      starPositions[i * 3 + 2] = radiusRange * Math.sin(phi) * Math.cos(theta);

      const colorRoll = Math.random();
      if (colorRoll > 0.8) {
        starColors[i * 3] = 0.95; // Golden yellow
        starColors[i * 3 + 1] = 0.8;
        starColors[i * 3 + 2] = 0.4;
      } else if (colorRoll > 0.5) {
        starColors[i * 3] = 0.22; // Neon Blue
        starColors[i * 3 + 1] = 0.74;
        starColors[i * 3 + 2] = 0.95;
      } else {
        starColors[i * 3] = 0.9; // White/ice
        starColors[i * 3 + 1] = 0.95;
        starColors[i * 3 + 2] = 1.0;
      }
    }
    starGeometry.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    starGeometry.setAttribute("color", new THREE.BufferAttribute(starColors, 3));

    const starMaterial = new THREE.PointsMaterial({
      size: 1.1,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // ----------------------------------------------------
    // TYPOGRAPHY TEXT GENERATION STRATEGY
    // ----------------------------------------------------
    const createTextSprite = (text: string, colorHex: string): THREE.Sprite => {
      const spriteCanvas = document.createElement("canvas");
      spriteCanvas.width = 256;
      spriteCanvas.height = 64;
      const tctx = spriteCanvas.getContext("2d")!;

      tctx.clearRect(0, 0, spriteCanvas.width, spriteCanvas.height);

      // Soft container box
      const gradient = tctx.createLinearGradient(0, 0, spriteCanvas.width, 0);
      gradient.addColorStop(0, "rgba(3, 7, 18, 0.85)");
      gradient.addColorStop(0.5, "rgba(15, 23, 42, 0.95)");
      gradient.addColorStop(1, "rgba(3, 7, 18, 0.85)");
      tctx.fillStyle = gradient;
      tctx.roundRect(4, 4, spriteCanvas.width - 8, spriteCanvas.height - 8, 12);
      tctx.fill();

      // Soft borders
      tctx.strokeStyle = colorHex;
      tctx.lineWidth = 1.5;
      tctx.roundRect(4, 4, spriteCanvas.width - 8, spriteCanvas.height - 8, 12);
      tctx.stroke();

      // Text draw
      tctx.fillStyle = "#ffffff";
      tctx.font = "bold 20px 'Space Grotesk', 'Inter', system-ui, sans-serif";
      tctx.textAlign = "center";
      tctx.textBaseline = "middle";
      tctx.shadowColor = colorHex;
      tctx.shadowBlur = 6;
      tctx.fillText(text, spriteCanvas.width / 2, spriteCanvas.height / 2);

      const spriteTexture = new THREE.CanvasTexture(spriteCanvas);
      const spriteMaterial = new THREE.SpriteMaterial({
        map: spriteTexture,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const sprite = new THREE.Sprite(spriteMaterial);
      sprite.scale.set(1.5, 0.375, 1);
      return sprite;
    };

    // ----------------------------------------------------
    // SCENE 01: HUMAN NODES
    // ----------------------------------------------------
    const humanNodesGroup = new THREE.Group();
    scene.add(humanNodesGroup);

    const humanNodes: { mesh: THREE.Mesh; pulseSpeed: number; pulseOffset: number }[] = [];
    const humanNodeCount = 28;
    const humanNodeGeometry = new THREE.SphereGeometry(0.18, 16, 16);

    for (let i = 0; i < humanNodeCount; i++) {
      // Place humanoid nodes orbitting a hemisphere of Earth closely
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 0.7 - 0.35); // centered clustering
      const orbitalRadius = globeRadius * (1.12 + Math.random() * 0.15);

      const x = orbitalRadius * Math.sin(phi) * Math.sin(theta);
      const y = orbitalRadius * Math.cos(phi);
      const z = orbitalRadius * Math.sin(phi) * Math.cos(theta);

      const colorIndex = i % 4;
      const colors = ["#38bdf8", "#06b6d4", "#a855f7", "#ec4899"];
      const nodeColor = colors[colorIndex];

      const nodeMat = new THREE.MeshPhongMaterial({
        color: nodeColor,
        emissive: nodeColor,
        emissiveIntensity: 1.2,
        transparent: true,
        opacity: 0.9,
      });

      const nodeMesh = new THREE.Mesh(humanNodeGeometry, nodeMat);
      nodeMesh.position.set(x, y, z);
      humanNodesGroup.add(nodeMesh);

      // Small orbit rings for each node
      const orbitRingGeom = new THREE.RingGeometry(0.24, 0.25, 16);
      const orbitRingMat = new THREE.MeshBasicMaterial({
        color: nodeColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
      });
      const orbitRing = new THREE.Mesh(orbitRingGeom, orbitRingMat);
      orbitRing.lookAt(new THREE.Vector3(0, 0, 0));
      nodeMesh.add(orbitRing);

      humanNodes.push({
        mesh: nodeMesh,
        pulseSpeed: 1.5 + Math.random() * 1.5,
        pulseOffset: Math.random() * Math.PI,
      });
    }

    // Connect human nodes with fine lines
    const humanLinesGeometry = new THREE.BufferGeometry();
    const humanLinePoints: number[] = [];

    // Connect nearest pairs
    for (let i = 0; i < humanNodes.length; i++) {
      for (let j = i + 1; j < humanNodes.length; j++) {
        const dist = humanNodes[i].mesh.position.distanceTo(humanNodes[j].mesh.position);
        if (dist < 2.5 && Math.random() > 0.35) {
          humanLinePoints.push(
            humanNodes[i].mesh.position.x,
            humanNodes[i].mesh.position.y,
            humanNodes[i].mesh.position.z,
            humanNodes[j].mesh.position.x,
            humanNodes[j].mesh.position.y,
            humanNodes[j].mesh.position.z
          );
        }
      }
    }
    humanLinesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(humanLinePoints, 3));
    const humanLinesMaterial = new THREE.LineBasicMaterial({
      color: "#0ea5e9",
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const humanLines = new THREE.LineSegments(humanLinesGeometry, humanLinesMaterial);
    humanNodesGroup.add(humanLines);

    // ----------------------------------------------------
    // SCENE 02: ADVANCED EXPANDING NEURAL TUNNEL
    // ----------------------------------------------------
    const tunnelGroup = new THREE.Group();
    scene.add(tunnelGroup);

    // Instanced Mesh for thousand humanoid neural nodes
    const instancedCount = 1200;
    const instGeom = new THREE.SphereGeometry(0.1, 8, 8);
    const instMat = new THREE.MeshPhongMaterial({
      color: "#06b6d4",
      emissive: "#0891b2",
      emissiveIntensity: 0.8,
    });
    const instancedMesh = new THREE.InstancedMesh(instGeom, instMat, instancedCount);

    const tempTransform = new THREE.Object3D();
    const instancedMetadata: { pos: THREE.Vector3; ringIndex: number; angle: number }[] = [];

    // Arrange nodes in a luxurious tunnel along the Z-axis (Z from 0 to -45)
    for (let i = 0; i < instancedCount; i++) {
      const zVal = -(Math.random() * 50); // z distance
      const densityMultiplier = 1.0 + Math.abs(zVal) * 0.08;
      const theta = Math.random() * Math.PI * 2;
      const scrollHelixRadius = 6.0 + Math.sin(zVal * 0.15) * 1.5 + Math.random() * 2.5;

      const x = Math.sin(theta) * scrollHelixRadius;
      const y = Math.cos(theta) * scrollHelixRadius;

      tempTransform.position.set(x, y, zVal);
      const scaleRoll = 0.5 + Math.random() * 1.2;
      tempTransform.scale.set(scaleRoll, scaleRoll, scaleRoll);
      tempTransform.updateMatrix();
      instancedMesh.setMatrixAt(i, tempTransform.matrix);

      instancedMetadata.push({
        pos: new THREE.Vector3(x, y, zVal),
        ringIndex: Math.floor(Math.abs(zVal) / 2),
        angle: theta,
      });
    }
    instancedMesh.instanceMatrix.needsUpdate = true;
    tunnelGroup.add(instancedMesh);

    // Draw tunnel ring lattices
    const tunnelLinesGeom = new THREE.BufferGeometry();
    const tunnelLinesPoints: number[] = [];

    for (let i = 0; i < instancedCount; i += 4) {
      // connecting close neighbors sequentially
      const nextIndex = (i + 1) % instancedCount;
      const targetPos = instancedMetadata[i].pos;
      const endPos = instancedMetadata[nextIndex].pos;

      if (targetPos.distanceTo(endPos) < 4.0) {
        tunnelLinesPoints.push(
          targetPos.x, targetPos.y, targetPos.z,
          endPos.x, endPos.y, endPos.z
        );
      }
    }
    tunnelLinesGeom.setAttribute("position", new THREE.Float32BufferAttribute(tunnelLinesPoints, 3));
    const tunnelLinesMat = new THREE.LineBasicMaterial({
      color: "#8b5cf6",
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });
    const tunnelLines = new THREE.LineSegments(tunnelLinesGeom, tunnelLinesMat);
    tunnelGroup.add(tunnelLines);

    // ----------------------------------------------------
    // SCENE 03: MAJOR GLOBE HUBS AND 3D SPLINE ARCS
    // ----------------------------------------------------
    const hubGroup = new THREE.Group();
    scene.add(hubGroup);

    const hubPoints: { name: string; pos: THREE.Vector3; color: string }[] = [];
    const cityMeshGeom = new THREE.SphereGeometry(0.16, 16, 16);

    HUB_CITIES.forEach((city) => {
      const cityPos = mapSphereCoords(city.lat, city.lon, globeRadius);
      hubPoints.push({ name: city.name, pos: cityPos, color: city.color });

      // Glowing City Marker Sphere
      const cityMat = new THREE.MeshPhongMaterial({
        color: city.color,
        emissive: city.color,
        emissiveIntensity: 1.8,
        transparent: true,
        opacity: 0.95,
      });
      const cityMesh = new THREE.Mesh(cityMeshGeom, cityMat);
      cityMesh.position.copy(cityPos);
      cityMesh.userData = { isCity: true, name: city.name };
      hubGroup.add(cityMesh);

      // Pulse beacon ring around city
      const pulseGeom = new THREE.RingGeometry(0.1, 0.45, 16);
      const pulseMat = new THREE.MeshBasicMaterial({
        color: city.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7,
      });
      const pulseMesh = new THREE.Mesh(pulseGeom, pulseMat);
      pulseMesh.lookAt(cityPos.clone().multiplyScalar(1.2));
      cityMesh.add(pulseMesh);
    });

    // Generate 3D Arcs between hubs
    interface CurvedArcPath {
      curve: THREE.QuadraticBezierCurve3;
      line: THREE.Line;
      textSprite: THREE.Sprite;
      languageText: string;
      lineColor: string;
      progress: number;
      speed: number;
    }
    const curvedPaths: CurvedArcPath[] = [];

    for (let i = 0; i < hubPoints.length; i++) {
      const fromHub = hubPoints[i];
      // Connect to next 3 cities uniquely to create a dense interlinking globe matrix
      for (let step = 1; step <= 3; step++) {
        const toHub = hubPoints[(i + step) % hubPoints.length];

        const start = fromHub.pos;
        const end = toHub.pos;

        // Quadratic Bezier midpoint arched outwards from globe
        const midPoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
        const height = start.distanceTo(end) * 0.38 + 0.6; // arch altitude
        midPoint.normalize().multiplyScalar(globeRadius + height);

        const curve = new THREE.QuadraticBezierCurve3(start, midPoint, end);
        const curvePoints = curve.getPoints(32);

        const pathGeom = new THREE.BufferGeometry().setFromPoints(curvePoints);
        const pathMat = new THREE.LineBasicMaterial({
          color: fromHub.color,
          transparent: true,
          opacity: 0.65,
          blending: THREE.AdditiveBlending,
        });
        const arcLine = new THREE.Line(pathGeom, pathMat);
        hubGroup.add(arcLine);

        // Select translation payload randomly
        const textSeed = TRANSLATION_WORDS[(i * 3 + step) % TRANSLATION_WORDS.length];
        const textSprite = createTextSprite(textSeed.text, textSeed.color);
        textSprite.position.copy(start);
        scene.add(textSprite);

        curvedPaths.push({
          curve,
          line: arcLine,
          textSprite,
          languageText: textSeed.text,
          lineColor: fromHub.color,
          progress: Math.random(), // staggered starts
          speed: 0.003 + Math.random() * 0.005,
        });
      }
    }

    // ----------------------------------------------------
    // SCENE 04: PLANETARY SYSTEM LAYERS
    // ----------------------------------------------------
    const solarSystemGroup = new THREE.Group();
    scene.add(solarSystemGroup);

    interface PlanetData {
      mesh: THREE.Mesh;
      orbitalRadius: number;
      speed: number;
      theta: number;
      color: string;
      ring?: THREE.Mesh;
    }
    const planets: PlanetData[] = [];

    const planetDefs = [
      { name: "Mercury", size: 0.28, dist: 5.5, color: "#9ca3af", speed: 0.012 },
      { name: "Venus", size: 0.44, dist: 7.5, color: "#fed7aa", speed: 0.009 },
      { name: "Mars", size: 0.36, dist: 10.5, color: "#f87171", speed: 0.007 },
      { name: "Jupiter", size: 1.1, dist: 14.5, color: "#fca5a5", speed: 0.004 },
      { name: "Saturn", size: 0.9, dist: 19.5, color: "#fef08a", speed: 0.003, hasRings: true },
      { name: "Neptune", size: 0.65, dist: 24.5, color: "#67e8f9", speed: 0.002 },
    ];

    planetDefs.forEach((p) => {
      // Planet sphere
      const planetGeom = new THREE.SphereGeometry(p.size, 24, 24);
      const planetMat = new THREE.MeshPhongMaterial({
        color: p.color,
        emissive: p.color,
        emissiveIntensity: 0.45,
        specular: "#ffffff",
        shininess: 25,
      });
      const planetMesh = new THREE.Mesh(planetGeom, planetMat);

      // Pre-add orbital ring spline
      const ringSplineGeom = new THREE.RingGeometry(p.dist - 0.03, p.dist + 0.03, 64);
      const ringSplineMat = new THREE.MeshBasicMaterial({
        color: p.color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.12,
      });
      const ringSpline = new THREE.Mesh(ringSplineGeom, ringSplineMat);
      ringSpline.rotation.x = Math.PI / 2;
      solarSystemGroup.add(ringSpline);

      let saturnRings: THREE.Mesh | undefined;
      if (p.hasRings) {
        // Saturn's beautiful glowing flat ring
        const ringGeom = new THREE.RingGeometry(p.size * 1.4, p.size * 2.3, 32);
        const ringMat = new THREE.MeshBasicMaterial({
          color: "#eab308",
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        });
        saturnRings = new THREE.Mesh(ringGeom, ringMat);
        saturnRings.rotation.x = Math.PI / 2.5;
        planetMesh.add(saturnRings);
      }

      solarSystemGroup.add(planetMesh);
      planets.push({
        mesh: planetMesh,
        orbitalRadius: p.dist,
        speed: p.speed,
        theta: Math.random() * Math.PI * 2,
        color: p.color,
        ring: saturnRings,
      });
    });

    // Interplanetary translation paths linking Earth with planets
    interface PlanetConnectionCurve {
      line: THREE.Line;
      geom: THREE.BufferGeometry;
      color: string;
      planetIndex: number;
    }
    const planetaryConnections: PlanetConnectionCurve[] = [];

    planets.forEach((pCoord, idx) => {
      const lineGeom = new THREE.BufferGeometry();
      const pointsArray = [new THREE.Vector3(0, 0, 0), pCoord.mesh.position];
      lineGeom.setFromPoints(pointsArray);

      const lineMat = new THREE.LineBasicMaterial({
        color: pCoord.color,
        transparent: true,
        opacity: 0.7,
        blending: THREE.AdditiveBlending,
      });
      const linkLine = new THREE.Line(lineGeom, lineMat);
      solarSystemGroup.add(linkLine);

      planetaryConnections.push({
        line: linkLine,
        geom: lineGeom,
        color: pCoord.color,
        planetIndex: idx,
      });
    });

    // ----------------------------------------------------
    // SCENE 05: GALACTIC PATHWAYS & SPIRALS
    // ----------------------------------------------------
    const galaxyGroup = new THREE.Group();
    scene.add(galaxyGroup);

    interface GalaxyData {
      points: THREE.Points;
      pos: THREE.Vector3;
      rotSpeed: number;
    }
    const galaxiesList: GalaxyData[] = [];

    const createSpiralGalaxy = (
      particleCount: number,
      galaxyColor: string,
      direction: number
    ): THREE.Points => {
      const galGeom = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const colors = new Float32Array(particleCount * 3);

      const colorVal = new THREE.Color(galaxyColor);

      for (let i = 0; i < particleCount; i++) {
        // Logarithmic spiral math: r = a * e^(b * theta)
        const arm = i % 2; // Two main spiral arms
        const angleOffset = arm * Math.PI;

        const theta = (i / particleCount) * Math.PI * 6; // spiral tight bounds
        const mathRad = 1.2 * Math.exp(0.18 * theta); // radius growth
        const noiseX = (Math.random() - 0.5) * (mathRad * 0.25);
        const noiseY = (Math.random() - 0.5) * (mathRad * 0.25);
        const noiseZ = (Math.random() - 0.5) * (mathRad * 0.12);

        const x = Math.cos(theta * direction + angleOffset) * mathRad + noiseX;
        const y = noiseZ; // Flat saucer shape
        const z = Math.sin(theta * direction + angleOffset) * mathRad + noiseY;

        positions[i * 3] = x;
        positions[i * 3 + 1] = y;
        positions[i * 3 + 2] = z;

        // Bright galactic center fading out to cold starry rim
        const fadeValue = Math.min(1.0, 4 / mathRad);
        colors[i * 3] = THREE.MathUtils.lerp(colorVal.r * 0.4, colorVal.r, fadeValue);
        colors[i * 3 + 1] = THREE.MathUtils.lerp(colorVal.g * 0.4, colorVal.g, fadeValue);
        colors[i * 3 + 2] = THREE.MathUtils.lerp(colorVal.b * 0.4, colorVal.b, fadeValue);
      }

      galGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      galGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

      const galMat = new THREE.PointsMaterial({
        size: 0.12,
        vertexColors: true,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
      });

      return new THREE.Points(galGeom, galMat);
    };

    // Instantiate two rival galaxies in the celestial canvas: Milky Way & Andromeda
    const milkyWayPoints = createSpiralGalaxy(2500, "#38bdf8", 1); // Cyan Milky Way
    milkyWayPoints.position.set(-18, 5, -35);
    galaxyGroup.add(milkyWayPoints);
    galaxiesList.push({ points: milkyWayPoints, pos: new THREE.Vector3(-18, 5, -35), rotSpeed: 0.003 });

    const andromedaPoints = createSpiralGalaxy(2500, "#ec4899", -1); // Pink/violet Andromeda
    andromedaPoints.position.set(18, -4, -40);
    galaxyGroup.add(andromedaPoints);
    galaxiesList.push({ points: andromedaPoints, pos: new THREE.Vector3(18, -4, -40), rotSpeed: -0.002 });

    // Connect galaxies to G.trans Solar Core with high-power light beam pipelines
    const milkyCurve = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(-18, 5, -35)]),
      new THREE.LineBasicMaterial({ color: "#22d3ee", transparent: true, opacity: 0.5 })
    );
    const andromedaCurve = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(18, -4, -40)]),
      new THREE.LineBasicMaterial({ color: "#f472b6", transparent: true, opacity: 0.5 })
    );
    galaxyGroup.add(milkyCurve, andromedaCurve);

    // ----------------------------------------------------
    // SCENE 06: UNIVERSAL NEURAL INFORMATION MATRIX
    // ----------------------------------------------------
    const universalGroup = new THREE.Group();
    scene.add(universalGroup);

    // Multitudes of small randomly distributed connection nodes to build a cosmos mesh
    const universeNodeCount = 180;
    const universalNodesPositions: THREE.Vector3[] = [];
    const universalNodesGeometry = new THREE.SphereGeometry(0.12, 8, 8);
    const universalNodesColors = ["#38bdf8", "#a855f7", "#ec4899", "#10b981", "#f59e0b"];

    for (let i = 0; i < universeNodeCount; i++) {
      const uRadius = 25 + Math.random() * 45;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(Math.random() * 2 - 1);

      const x = uRadius * Math.sin(phi) * Math.sin(theta);
      const y = uRadius * Math.cos(phi);
      const z = uRadius * Math.sin(phi) * Math.cos(theta);

      const uNodePos = new THREE.Vector3(x, y, z);
      universalNodesPositions.push(uNodePos);

      const uColor = universalNodesColors[i % universalNodesColors.length];
      const uNodeMat = new THREE.MeshBasicMaterial({
        color: uColor,
        transparent: true,
        opacity: 0.8,
      });

      const uNodeMesh = new THREE.Mesh(universalNodesGeometry, uNodeMat);
      uNodeMesh.position.copy(uNodePos);
      universalGroup.add(uNodeMesh);
    }

    // Connect them with a complex spiderweb network lattice
    const uLinePoints: number[] = [];
    for (let i = 0; i < universeNodeCount; i += 2) {
      // connect to nearest 2 nodes
      const target = universalNodesPositions[i];
      let nearestDist1 = Infinity;
      let nearestIdx1 = -1;
      let nearestDist2 = Infinity;
      let nearestIdx2 = -1;

      for (let j = 0; j < universeNodeCount; j++) {
        if (i === j) continue;
        const d = target.distanceTo(universalNodesPositions[j]);
        if (d < nearestDist1) {
          nearestDist2 = nearestDist1;
          nearestIdx2 = nearestIdx1;
          nearestDist1 = d;
          nearestIdx1 = j;
        } else if (d < nearestDist2) {
          nearestDist2 = d;
          nearestIdx2 = j;
        }
      }

      if (nearestIdx1 !== -1 && nearestDist1 < 18.0) {
        const neighbor = universalNodesPositions[nearestIdx1];
        uLinePoints.push(target.x, target.y, target.z, neighbor.x, neighbor.y, neighbor.z);
      }
      if (nearestIdx2 !== -1 && nearestDist2 < 18.0) {
        const neighbor = universalNodesPositions[nearestIdx2];
        uLinePoints.push(target.x, target.y, target.z, neighbor.x, neighbor.y, neighbor.z);
      }
    }

    const universalLinesGeom = new THREE.BufferGeometry();
    universalLinesGeom.setAttribute("position", new THREE.Float32BufferAttribute(uLinePoints, 3));
    const universalLinesMat = new THREE.LineBasicMaterial({
      color: "#475569",
      transparent: true,
      opacity: 0.35,
    });
    const universalLines = new THREE.LineSegments(universalLinesGeom, universalLinesMat);
    universalGroup.add(universalLines);

    // ----------------------------------------------------
    // SCENE 07: ASCENSION / WARP SPEED DRIVE TUNNEL
    // ----------------------------------------------------
    const warpGroup = new THREE.Group();
    scene.add(warpGroup);

    const warpLineCount = 140;
    const warpGeometry = new THREE.BufferGeometry();
    const warpPositions = new Float32Array(warpLineCount * 3 * 2);

    for (let i = 0; i < warpLineCount; i++) {
      // Lines extending forward along the Z axis toward the viewer
      const angle = Math.random() * Math.PI * 2;
      const rad = 2 + Math.random() * 12;
      const startZ = -(Math.random() * 100 + 40);
      const endZ = startZ + 8 + Math.random() * 25; // Speed lines aspect

      const x = Math.cos(angle) * rad;
      const y = Math.sin(angle) * rad;

      warpPositions[i * 6] = x;
      warpPositions[i * 6 + 1] = y;
      warpPositions[i * 6 + 2] = startZ;

      warpPositions[i * 6 + 3] = x;
      warpPositions[i * 6 + 4] = y;
      warpPositions[i * 6 + 5] = endZ;
    }
    warpGeometry.setAttribute("position", new THREE.BufferAttribute(warpPositions, 3));
    const warpMaterial = new THREE.LineBasicMaterial({
      color: "#38bdf8",
      transparent: true,
      opacity: 0.05, // start invisible, spikes on transition 6->7
      blending: THREE.AdditiveBlending,
      linewidth: 2,
    });
    const warpLinesMesh = new THREE.LineSegments(warpGeometry, warpMaterial);
    warpGroup.add(warpLinesMesh);

    // G.Trans Ascension: A massive glowing Torus Halo Ring surrounding Earth
    const torusGeom = new THREE.TorusGeometry(5.2, 0.15, 16, 100);
    const torusMat = new THREE.MeshBasicMaterial({
      color: "#22d3ee",
      transparent: true,
      opacity: 0.0, // starts invisible, flashes intensely during Scene 7
      blending: THREE.AdditiveBlending,
    });
    const torusRingMesh = new THREE.Mesh(torusGeom, torusMat);
    torusRingMesh.rotation.x = Math.PI / 2.5;
    scene.add(torusRingMesh);

    // ----------------------------------------------------
    // RAYCASTING FOR INTERACTION
    // ----------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleCanvasClick = (event: MouseEvent) => {
      // Normalize mouse coordinates
      const rect = renderer.domElement.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouse, camera);

      // Check hits on G.trans hub cities
      const intersects = raycaster.intersectObjects(hubGroup.children, true);

      if (intersects.length > 0) {
        const hit = intersects[0].object;
        if (hit.userData && hit.userData.isCity) {
          const cityName = hit.userData.name;

          // Trigger synthesizer sound note and dispatch reactive event
          audio.playPing(784 + Math.random() * 400, 0.15);
          onNodeClick(cityName);

          // Animate small shockwave on node
          let pulseFactor = 0.5;
          const animatePulse = () => {
            const pulseMesh = hit.children[0] as THREE.Mesh;
            const pulseMat = pulseMesh.material as THREE.MeshBasicMaterial;
            if (pulseFactor < 3.2) {
              pulseFactor += 0.18;
              pulseMesh.scale.set(pulseFactor, pulseFactor, pulseFactor);
              pulseMat.opacity = (3.2 - pulseFactor) / 2.5;
              requestAnimationFrame(animatePulse);
            } else {
              pulseMesh.scale.set(1, 1, 1);
              pulseMat.opacity = 0.7;
            }
          };
          animatePulse();
        }
      }
    };

    renderer.domElement.addEventListener("click", handleCanvasClick);

    // ----------------------------------------------------
    // ANIMATION & SCROLL RENDERING ENGINE
    // ----------------------------------------------------
    let easedScroll = 0;
    const clock = new THREE.Clock();
    let frameCount = 0;
    let lastTime = performance.now();

    const tick = () => {
      frameCount++;
      const currentTime = performance.now();
      if (currentTime - lastTime >= 1000) {
        if (onFpsUpdate) {
          onFpsUpdate(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        }
        frameCount = 0;
        lastTime = currentTime;
      }

      const delta = clock.getDelta();
      const runTime = clock.getElapsedTime();

      // Lerp eased scroll to scrollProgress smoothly
      const targetScroll = scrollProgressRef.current;
      easedScroll += (targetScroll - easedScroll) * 0.055; // ultra-smooth interpolation

      // Pitch intensity updates to synthesizer
      audio.setIntensity(easedScroll / 7);

      // --- Scene Morphs Organic Visibility Control ---
      // Toggle node group visibilities dynamically with alpha fades
      
      // Scene 01 human cluster
      if (easedScroll < 2.5) {
        humanNodesGroup.visible = true;
        (humanLines.material as THREE.LineBasicMaterial).opacity = Math.max(0, Math.min(0.55, (2.0 - easedScroll) * 0.5));
        humanNodes.forEach((node) => {
          (node.mesh.material as THREE.MeshPhongMaterial).opacity = Math.max(
            0,
            Math.min(0.9, (2.0 - easedScroll) * 0.9)
          );
        });
      } else {
        humanNodesGroup.visible = false;
      }

      // Scene 02 Tunnel Node Lattice
      if (easedScroll >= 0.5 && easedScroll < 3.5) {
        tunnelGroup.visible = true;
        // Fade in and out
        let tunnelAlpha = 1.0;
        if (easedScroll < 1.5) tunnelAlpha = (easedScroll - 0.5); // fade in
        else if (easedScroll > 2.5) tunnelAlpha = (3.5 - easedScroll); // fade out
        tunnelAlpha = Math.max(0, Math.min(1, tunnelAlpha));

        instMat.opacity = tunnelAlpha * 0.85;
        tunnelLinesMat.opacity = tunnelAlpha * 0.28;
      } else {
        tunnelGroup.visible = false;
      }

      // Scene 03 Hub Global Lines
      if (easedScroll >= 1.5 && easedScroll < 4.5) {
        hubGroup.visible = true;
        let hubAlpha = 1.0;
        if (easedScroll < 2.5) hubAlpha = (easedScroll - 1.5);
        else if (easedScroll > 3.5) hubAlpha = (4.5 - easedScroll);
        hubAlpha = Math.max(0, Math.min(1, hubAlpha));

        hubGroup.children.forEach((child) => {
          if (child instanceof THREE.Mesh) {
            (child.material as THREE.MeshBasicMaterial).opacity = hubAlpha * 0.95;
            if (child.children[0]) {
              ((child.children[0] as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = hubAlpha * 0.7;
            }
          } else if (child instanceof THREE.Line) {
            (child.material as THREE.LineBasicMaterial).opacity = hubAlpha * 0.65;
          }
        });
      } else {
        hubGroup.visible = false;
      }

      // Scene 04 Solar System Mesh Group
      if (easedScroll >= 2.5 && easedScroll < 5.5) {
        solarSystemGroup.visible = true;
        let pAlpha = 1.0;
        if (easedScroll < 3.5) pAlpha = (easedScroll - 2.5);
        else if (easedScroll > 4.5) pAlpha = (5.5 - easedScroll);
        pAlpha = Math.max(0, Math.min(1, pAlpha));

        planets.forEach((p) => {
          (p.mesh.material as THREE.MeshPhongMaterial).opacity = pAlpha;
          p.mesh.visible = pAlpha > 0.05;
          if (p.ring) {
            (p.ring.material as THREE.MeshBasicMaterial).opacity = pAlpha * 0.65;
          }
        });
        planetaryConnections.forEach((conn) => {
          (conn.line.material as THREE.LineBasicMaterial).opacity = pAlpha * 0.7;
        });
      } else {
        solarSystemGroup.visible = false;
      }

      // Scene 05 Galaxies
      if (easedScroll >= 3.5 && easedScroll < 6.5) {
        galaxyGroup.visible = true;
        let galAlpha = 1.0;
        if (easedScroll < 4.5) galAlpha = (easedScroll - 3.5);
        else if (easedScroll > 5.5) galAlpha = (6.5 - easedScroll);
        galAlpha = Math.max(0, Math.min(1, galAlpha));

        (milkyWayPoints.material as THREE.PointsMaterial).opacity = galAlpha * 0.65;
        (andromedaPoints.material as THREE.PointsMaterial).opacity = galAlpha * 0.65;
        (milkyCurve.material as THREE.LineBasicMaterial).opacity = galAlpha * 0.5;
        (andromedaCurve.material as THREE.LineBasicMaterial).opacity = galAlpha * 0.5;
      } else {
        galaxyGroup.visible = false;
      }

      // Scene 06 Universal Communication Mesh Net
      if (easedScroll >= 4.5) {
        universalGroup.visible = true;
        let uAlpha = 1.0;
        if (easedScroll < 5.5) uAlpha = (easedScroll - 4.5);
        uAlpha = Math.max(0, Math.min(1, uAlpha));

        universalLinesMat.opacity = uAlpha * 0.35;
      } else {
        universalGroup.visible = false;
      }

      // Scene 07 Ascension Details
      if (easedScroll >= 5.5) {
        warpGroup.visible = true;
        // High peak opacity inside Warp Drive speed range
        let warpOpacity = 0.0;
        if (easedScroll >= 5.5 && easedScroll < 6.8) {
          warpOpacity = (easedScroll - 5.5) * 0.85; // accelerate speed spikes
        } else if (easedScroll >= 6.8) {
          warpOpacity = Math.max(0.0, 0.85 - (easedScroll - 6.8) * 4); // brake back down cleanly
        }
        warpMaterial.opacity = warpOpacity;

        // Torus Ring Fade
        let torusAlpha = 0.0;
        if (easedScroll >= 6.4) {
          torusAlpha = Math.min(0.9, (easedScroll - 6.4) * 1.5);
        }
        torusMat.opacity = torusAlpha;
        torusRingMesh.rotation.z += 0.01;
        // Expand wrap torus radius gently
        const torusScale = 1.0 + Math.sin(runTime * 2) * 0.04;
        torusRingMesh.scale.set(torusScale, torusScale, torusScale);
      } else {
        warpGroup.visible = false;
        torusMat.opacity = 0.0;
      }

      // --- Core Globe Rotation & Scaling ---
      let globeScale = 1.0;
      if (easedScroll >= 3.0 && easedScroll < 4.5) {
        // Shrink Earth to act as sun in solar system
        const progressInSystem = (easedScroll - 3.0) / 1.5;
        globeScale = THREE.MathUtils.lerp(1.0, 0.3, progressInSystem);
      } else if (easedScroll >= 4.5 && easedScroll < 6.0) {
        // Ultra-micro node in galactic web
        globeScale = 0.3;
      } else if (easedScroll >= 6.0) {
        // Huge ascension snapback zoom in
        const ascensionProgress = Math.min(1.0, (easedScroll - 6.0));
        globeScale = THREE.MathUtils.lerp(0.3, 1.45, ascensionProgress);
      }
      globeMesh.scale.set(globeScale, globeScale, globeScale);

      // Rotate Globe Core constantly
      globeMesh.rotation.y += 0.003;
      globeMesh.rotation.x = 0.15 + Math.sin(runTime * 0.25) * 0.05;

      // --- Node Animations (Scene 01) ---
      humanNodes.forEach((node) => {
        const timeFactor = runTime * node.pulseSpeed + node.pulseOffset;
        const scaleVal = 0.95 + Math.sin(timeFactor) * 0.25;
        node.mesh.scale.set(scaleVal, scaleVal, scaleVal);
      });

      // --- Bezier Translation Particles sliding (Scene 03) ---
      if (hubGroup.visible) {
        curvedPaths.forEach((path) => {
          path.progress += path.speed;
          if (path.progress > 1.0) path.progress = 0;

          // Compute 3D node point on Curve
          const particle3DPos = path.curve.getPointAt(path.progress);
          path.textSprite.position.copy(particle3DPos);

          // Always face active camera billboard-style
          path.textSprite.quaternion.copy(camera.quaternion);

          // Subtle bounce size scaling
          const textScale = 0.65 + Math.sin(runTime * 4 + path.progress * 10) * 0.1;
          path.textSprite.scale.set(textScale * 1.5, textScale * 0.375, 1);
        });
      } else {
        // move them offscreen to prevent random debris
        curvedPaths.forEach((path) => {
          path.textSprite.position.set(200, 200, 200);
        });
      }

      // --- Planetary Orbit Trajectories (Scene 04) ---
      if (solarSystemGroup.visible) {
        planets.forEach((p, index) => {
          p.theta += p.speed;
          const px = Math.sin(p.theta) * p.orbitalRadius;
          const pz = Math.cos(p.theta) * p.orbitalRadius;
          p.mesh.position.set(px, 0, pz);
          p.mesh.rotation.y += 0.015;

          // Update lines drawing linking Sun/Earth to each planet
          const pConn = planetaryConnections[index];
          const positionAttr = pConn.geom.getAttribute("position") as THREE.BufferAttribute;
          positionAttr.setXYZ(1, px, 0, pz); // Set target city pos on index 1 node
          positionAttr.needsUpdate = true;
        });
      }

      // --- Galactic Rotation Speeds (Scene 05) ---
      if (galaxyGroup.visible) {
        galaxiesList.forEach((gal) => {
          gal.points.rotation.y += gal.rotSpeed;
          // slow cosmic rock tilt
          gal.points.rotation.x = Math.sin(runTime * 0.12) * 0.12;
        });
      }

      // ----------------------------------------------------
      // CINEMATIC CAMERA SYSTEM PARALLAX SPLINE CONTROLLER
      // ----------------------------------------------------
      // Translate raw numeric progress [0..7] into customized paths
      if (easedScroll >= 0 && easedScroll < 1.0) {
        // Scene 01: Zoom close to Earth facing front node clusters
        const t = easedScroll;
        camera.position.x = 0;
        camera.position.y = THREE.MathUtils.lerp(1.2, 0.0, t);
        camera.position.z = THREE.MathUtils.lerp(12.0, 7.8, t);
        camera.lookAt(0, 0, 0);
      } else if (easedScroll >= 1.0 && easedScroll < 2.0) {
        // Scene 02: Orbit and dive deep inside the cyber Tunnel
        const t = easedScroll - 1.0;
        camera.position.x = THREE.MathUtils.lerp(0.0, 3.8, t);
        camera.position.y = THREE.MathUtils.lerp(0.0, -2.4, t);
        camera.position.z = THREE.MathUtils.lerp(7.8, -25.0, t);
        // rotate slightly downward inside the spiral axis
        const lookTarget = new THREE.Vector3(
          0,
          0,
          THREE.MathUtils.lerp(0.0, -35.0, t)
        );
        camera.lookAt(lookTarget);
      } else if (easedScroll >= 2.0 && easedScroll < 3.0) {
        // Scene 03: Dive rocket back out to face global high-tech Earth hubs
        const t = easedScroll - 2.0;
        camera.position.x = THREE.MathUtils.lerp(3.8, 0.0, t);
        camera.position.y = THREE.MathUtils.lerp(-2.4, 3.2, t);
        camera.position.z = THREE.MathUtils.lerp(-25.0, 11.5, t);
        camera.lookAt(0, 0, 0);
      } else if (easedScroll >= 3.0 && easedScroll < 4.0) {
        // Scene 04: Fly high up to inclined high angle to observe entire solar system
        const t = easedScroll - 3.0;
        camera.position.x = THREE.MathUtils.lerp(0.0, 0.0, t);
        camera.position.y = THREE.MathUtils.lerp(3.2, 14.0, t);
        camera.position.z = THREE.MathUtils.lerp(11.5, 34.0, t);
        camera.lookAt(0, 0, 0);
      } else if (easedScroll >= 4.0 && easedScroll < 5.0) {
        // Scene 05: Pull further out and pan camera lateral to view gigantic binary galaxies
        const t = easedScroll - 4.0;
        camera.position.x = THREE.MathUtils.lerp(0.0, -5.0, t);
        camera.position.y = THREE.MathUtils.lerp(14.0, 8.0, t);
        camera.position.z = THREE.MathUtils.lerp(34.0, 68.0, t);
        // Look at midpoint between Solar System and Milky Way Andromeda galactic bridges
        const lookTarget = new THREE.Vector3(
          THREE.MathUtils.lerp(0, -6, t),
          0,
          THREE.MathUtils.lerp(0, -15, t)
        );
        camera.lookAt(lookTarget);
      } else if (easedScroll >= 5.0 && easedScroll < 6.0) {
        // Scene 06: Enter raw neural grid. Look around at grid lattice
        const t = easedScroll - 5.0;
        camera.position.x = THREE.MathUtils.lerp(-5.0, 8.0, t);
        camera.position.y = THREE.MathUtils.lerp(8.0, 12.0, t);
        camera.position.z = THREE.MathUtils.lerp(68.0, 48.0, t);
        const lookTarget = new THREE.Vector3(0, 0, 0);
        camera.lookAt(lookTarget);
      } else if (easedScroll >= 6.0 && easedScroll < 7.0) {
        // Scene 07: Massive high-acceleration Warp Drive snapback back to central Earth Core
        const t = easedScroll - 6.0;
        
        // Scurve easing to simulate dramatic deceleration
        const easeDecel = Math.pow(t - 1, 3) + 1; // custom cubic out ease
        
        camera.position.x = THREE.MathUtils.lerp(8.0, 0.0, easeDecel);
        camera.position.y = THREE.MathUtils.lerp(12.0, 0.0, easeDecel);
        camera.position.z = THREE.MathUtils.lerp(48.0, 10.8, easeDecel);
        camera.lookAt(0, 0, 0);
      } else {
        // Final moment slight drift / orbit panning
        const finalTime = runTime * 0.18;
        camera.position.x = Math.sin(finalTime) * 1.5;
        camera.position.y = Math.cos(finalTime) * 0.8;
        camera.position.z = 10.8 + Math.sin(finalTime * 2) * 0.6;
        camera.lookAt(0, 0, 0);
      }

      renderer.render(scene, camera);
      requestAnimationFrame(tick);
    };

    tick();

    // ----------------------------------------------------
    // WINDOW RESIZE ADAPTER
    // ----------------------------------------------------
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(containerRef.current);

    // --- Cleanup Memory ---
    return () => {
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener("click", handleCanvasClick);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      // Dispose resources
      earthGeometry.dispose();
      earthTexture.dispose();
      earthMaterial.dispose();
      atmosphereGeom.dispose();
      atmosphereMat.dispose();
      coreGeom.dispose();
      coreMat.dispose();

      starGeometry.dispose();
      starMaterial.dispose();

      humanNodeGeometry.dispose();
      humanLinesGeometry.dispose();
      humanLinesMaterial.dispose();
      instGeom.dispose();
      instMat.dispose();
      tunnelLinesGeom.dispose();
      tunnelLinesMat.dispose();

      cityMeshGeom.dispose();
      curvedPaths.forEach((path) => {
        path.textSprite.material.map?.dispose();
        path.textSprite.material.dispose();
      });

      planets.forEach((p) => {
        p.mesh.geometry.dispose();
        if (Array.isArray(p.mesh.material)) {
          p.mesh.material.forEach((m) => m.dispose());
        } else {
          p.mesh.material.dispose();
        }
        if (p.ring) p.ring.geometry.dispose();
      });
      planetaryConnections.forEach((conn) => {
        conn.line.geometry.dispose();
        (conn.line.material as THREE.Material).dispose();
      });

      galaxiesList.forEach((gal) => {
        gal.points.geometry.dispose();
        (gal.points.material as THREE.Material).dispose();
      });

      universalNodesGeometry.dispose();
      universalLinesGeom.dispose();
      universalLinesMat.dispose();

      warpGeometry.dispose();
      warpMaterial.dispose();

      torusGeom.dispose();
      torusMat.dispose();

      renderer.dispose();
    };
  }, [onNodeClick, onFpsUpdate]);

  return <div id="webgl-canvas-container" className="w-full h-full relative outline-none" ref={containerRef} />;
};
