import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function CakeScene({ candlesLit }) {
  const mountRef = useRef(null);
  const candlesLitRef = useRef(candlesLit);

  useEffect(() => {
    candlesLitRef.current = candlesLit;
  }, [candlesLit]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch {
      mount.dataset.unavailable = 'true';
      return undefined;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 3.8, 8.5);
    camera.lookAt(0, 0.7, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffd7df, 1.5));
    const keyLight = new THREE.PointLight(0xff8fa9, 75, 20);
    keyLight.position.set(-3, 5, 5);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0xffd486, 55, 16);
    rimLight.position.set(4, 3, -3);
    scene.add(rimLight);

    const cake = new THREE.Group();
    scene.add(cake);

    const material = (color, roughness = 0.42, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const baseMat = material('#9e486d', 0.31);
    const middleMat = material('#e19bab', 0.34);
    const topMat = material('#ffe2db', 0.28);
    const icingMat = material('#fff3e8', 0.25);
    const goldMat = material('#d9a85d', 0.25, 0.72);
    const candleMat = material('#fff0dc', 0.3);

    const cylinder = (radiusTop, radiusBottom, height, y, mat, radialSegments = 64) => {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radialSegments),
        mat,
      );
      mesh.position.y = y;
      cake.add(mesh);
      return mesh;
    };

    cylinder(1.7, 1.76, 0.72, 0.38, baseMat);
    cylinder(1.39, 1.45, 0.7, 1.04, middleMat);
    cylinder(1.06, 1.1, 0.62, 1.65, topMat);

    const icing = cylinder(1.08, 1.1, 0.13, 1.94, icingMat);
    icing.scale.set(1, 1, 1);
    for (let i = 0; i < 15; i += 1) {
      const angle = (i / 15) * Math.PI * 2;
      const drip = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 14, 12),
        icingMat,
      );
      drip.scale.set(0.72, 1.2, 0.72);
      drip.position.set(Math.cos(angle) * 1.04, 1.82 - (i % 3) * 0.045, Math.sin(angle) * 1.04);
      cake.add(drip);
    }

    const plate = new THREE.Mesh(
      new THREE.CylinderGeometry(2.04, 2.08, 0.12, 72),
      goldMat,
    );
    plate.position.y = -0.02;
    cake.add(plate);
    const plateFoot = new THREE.Mesh(
      new THREE.CylinderGeometry(1.3, 1.52, 0.17, 64),
      material('#f7d8cb', 0.3, 0.2),
    );
    plateFoot.position.y = -0.16;
    cake.add(plateFoot);

    for (let i = 0; i < 9; i += 1) {
      const angle = (i / 9) * Math.PI * 2 + 0.2;
      const berry = new THREE.Mesh(
        new THREE.SphereGeometry(0.105, 18, 14),
        material(i % 2 ? '#c24c70' : '#9a304f', 0.24),
      );
      berry.position.set(Math.cos(angle) * 0.75, 2.05, Math.sin(angle) * 0.75);
      cake.add(berry);
    }

    const flames = [];
    for (let i = 0; i < 5; i += 1) {
      const angle = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * 0.59;
      const z = Math.sin(angle) * 0.59;
      const candle = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.075, 0.52, 12),
        candleMat,
      );
      candle.position.set(x, 2.28, z);
      cake.add(candle);

      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.076, 0.075, 12),
        goldMat,
      );
      stripe.position.set(x, 2.3, z);
      cake.add(stripe);

      const flame = new THREE.Mesh(
        new THREE.SphereGeometry(0.115, 16, 16),
        new THREE.MeshBasicMaterial({ color: '#ffc977' }),
      );
      flame.scale.set(0.72, 1.35, 0.72);
      flame.position.set(x, 2.62, z);
      cake.add(flame);
      flames.push(flame);
    }

    const particleCount = window.innerWidth < 600 ? 90 : 155;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 8;
      particlePositions[i * 3 + 1] = Math.random() * 5 - 1;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5;
      const color = new THREE.Color(i % 3 === 0 ? '#ffd486' : '#f5aac4');
      particleColors[i * 3] = color.r;
      particleColors[i * 3 + 1] = color.g;
      particleColors[i * 3 + 2] = color.b;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));
    const particles = new THREE.Points(
      particleGeometry,
      new THREE.PointsMaterial({
        size: 0.045,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        sizeAttenuation: true,
      }),
    );
    scene.add(particles);

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1);
      const height = Math.max(mount.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(mount);

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (event) => {
      const bounds = mount.getBoundingClientRect();
      pointerX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.32;
      pointerY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.18;
    };
    mount.addEventListener('pointermove', onPointerMove);

    let frameId;
    const start = performance.now();
    const animate = (now) => {
      const time = (now - start) / 1000;
      cake.rotation.y += (pointerX + Math.sin(time * 0.5) * 0.12 - cake.rotation.y) * 0.025;
      cake.rotation.x += (pointerY - cake.rotation.x) * 0.025;
      cake.position.y = Math.sin(time * 0.9) * 0.08;
      flames.forEach((flame, index) => {
        flame.visible = candlesLitRef.current;
        flame.scale.y = 1.25 + Math.sin(time * 12 + index) * 0.15;
      });
      particles.rotation.y = Math.sin(time * 0.08) * 0.08;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      mount.removeEventListener('pointermove', onPointerMove);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          if (Array.isArray(object.material)) object.material.forEach((item) => item.dispose());
          else object.material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="cake-scene" ref={mountRef} role="img" aria-label="An animated three-dimensional birthday cake with glowing candles">
      <div className="cake-scene-fallback" aria-hidden="true">
        <span>🎂</span>
      </div>
    </div>
  );
}
