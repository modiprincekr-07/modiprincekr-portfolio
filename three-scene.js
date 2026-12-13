/* ==========================================================================
   Scroll-Driven Three.js WebGL Sculptural Backdrop (#three-canvas)
   8-Wave Undulating Torus + Frosted Core + Orbital Glass Capsules
   ========================================================================== */

const THREE_CDN = 'https://esm.sh/three@0.170.0';

async function initThreeScene() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  let THREE;
  try {
    THREE = await import(THREE_CDN);
  } catch (err) {
    /* Graceful fallback to CSS grid backdrop if offline or WebGL blocked */
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(dpr);
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 60);
  camera.position.set(0, 0, 8.2);

  // Studio 3-point lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
  keyLight.position.set(5, 6, 7);
  scene.add(keyLight);

  const rimIndigo = new THREE.PointLight(0x818cf8, 5.5, 22);
  rimIndigo.position.set(-4.5, 2.5, 3.5);
  scene.add(rimIndigo);

  const rimEmerald = new THREE.PointLight(0x34d399, 4.5, 22);
  rimEmerald.position.set(4.5, -3.2, 2.8);
  scene.add(rimEmerald);

  // 8-Wave Undulating Closed Curve -> TubeGeometry
  class EightWaveCurve extends THREE.Curve {
    getPoint(t, optionalTarget = new THREE.Vector3()) {
      const angle = t * Math.PI * 2;
      const r = 1.85 + 0.22 * Math.cos(8 * angle);
      const x = r * Math.cos(angle);
      const y = r * Math.sin(angle);
      const z = 0.28 * Math.sin(4 * angle);
      return optionalTarget.set(x, y, z);
    }
  }

  const assembly = new THREE.Group();
  scene.add(assembly);

  const torusGeo = new THREE.TubeGeometry(new EightWaveCurve(), 192, 0.19, 28, true);
  const torusMat = new THREE.MeshPhysicalMaterial({
    color: 0x1b1b24,
    metalness: 0.78,
    roughness: 0.22,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12
  });
  const torusMesh = new THREE.Mesh(torusGeo, torusMat);
  assembly.add(torusMesh);

  // Inner Frosted Core
  const coreGeo = new THREE.IcosahedronGeometry(0.74, 2);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: 0x818cf8,
    metalness: 0.12,
    roughness: 0.18,
    transparent: true,
    opacity: 0.58,
    clearcoat: 1.0
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  assembly.add(coreMesh);

  // Wireframe Precision Cage
  const cageGeo = new THREE.IcosahedronGeometry(1.06, 1);
  const cageMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    wireframe: true,
    transparent: true,
    opacity: 0.18
  });
  const cageMesh = new THREE.Mesh(cageGeo, cageMat);
  assembly.add(cageMesh);

  // Floating Orbital Glass Capsules
  const capsuleOrbit = new THREE.Group();
  assembly.add(capsuleOrbit);

  const capsuleGeo = new THREE.CapsuleGeometry(0.11, 0.34, 8, 16);
  const capsuleMat = new THREE.MeshPhysicalMaterial({
    color: 0xe4e4ef,
    metalness: 0.25,
    roughness: 0.1,
    transparent: true,
    opacity: 0.65,
    clearcoat: 1.0
  });

  const capsules = [];
  for (let i = 0; i < 6; i++) {
    const theta = (i / 6) * Math.PI * 2;
    const mesh = new THREE.Mesh(capsuleGeo, capsuleMat);
    const radius = 2.75 + (i % 2) * 0.35;
    mesh.position.set(
      Math.cos(theta) * radius,
      Math.sin(theta) * radius * 0.72,
      Math.sin(theta * 2) * 0.75
    );
    mesh.rotation.set(theta * 0.5, theta, Math.PI * 0.25);
    capsuleOrbit.add(mesh);
    capsules.push({ mesh, baseAngle: theta, radius });
  }

  function applyThemePalette() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
      torusMat.color.setHex(0xd4d4dc);
      torusMat.metalness = 0.45;
      torusMat.roughness = 0.26;
      coreMat.color.setHex(0x4f46e5);
      coreMat.opacity = 0.42;
      cageMat.color.setHex(0x059669);
      cageMat.opacity = 0.2;
      capsuleMat.color.setHex(0xffffff);
      capsuleMat.opacity = 0.75;
      ambientLight.intensity = 0.85;
      rimIndigo.intensity = 3.2;
      rimEmerald.intensity = 2.8;
    } else {
      torusMat.color.setHex(0x1b1b24);
      torusMat.metalness = 0.78;
      torusMat.roughness = 0.22;
      coreMat.color.setHex(0x818cf8);
      coreMat.opacity = 0.58;
      cageMat.color.setHex(0x34d399);
      cageMat.opacity = 0.18;
      capsuleMat.color.setHex(0xe4e4ef);
      capsuleMat.opacity = 0.65;
      ambientLight.intensity = 0.55;
      rimIndigo.intensity = 5.5;
      rimEmerald.intensity = 4.5;
    }
  }

  applyThemePalette();
  const themeObserver = new MutationObserver(applyThemePalette);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  // Scroll + Pointer/Touch Drag Kinematics
  let targetScroll = 0;
  let smoothScroll = 0;
  let pointerX = 0;
  let pointerY = 0;
  let dragOffsetX = 0;
  let dragOffsetY = 0;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;

  function updateScrollTarget() {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }
  updateScrollTarget();
  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  window.addEventListener('pointerdown', (e) => {
    if (e.target.closest('a, button, input, label, .kinetic-card, .dial-key')) return;
    isDragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
  }, { passive: true });

  window.addEventListener('pointermove', (e) => {
    pointerX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointerY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    if (isDragging) {
      dragOffsetY += (e.clientX - lastX) * 0.0055;
      dragOffsetX += (e.clientY - lastY) * 0.0055;
      lastX = e.clientX;
      lastY = e.clientY;
    }
  }, { passive: true });

  window.addEventListener('pointerup', () => { isDragging = false; }, { passive: true });
  window.addEventListener('pointercancel', () => { isDragging = false; }, { passive: true });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight, false);
  });

  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clock = new THREE.Clock();

  function animate() {
    const elapsed = clock.getElapsedTime();
    smoothScroll += (targetScroll - smoothScroll) * 0.065;

    if (!isDragging) {
      dragOffsetX *= 0.96;
      dragOffsetY *= 0.96;
    }

    const motionScale = prefersReduced ? 0.15 : 1;
    const isNarrow = window.innerWidth < 860;
    const baseScale = isNarrow ? 0.68 : 0.96;
    const morphScale = baseScale * (1 + 0.14 * Math.sin(smoothScroll * Math.PI));

    // Scroll-driven XYZ rotation + pointer parallax + drag offset
    assembly.rotation.x = 0.42 + smoothScroll * Math.PI * 1.35 + pointerY * 0.22 * motionScale + dragOffsetX;
    assembly.rotation.y = elapsed * 0.18 * motionScale + smoothScroll * Math.PI * 2.1 + pointerX * 0.28 * motionScale + dragOffsetY;
    assembly.rotation.z = smoothScroll * 0.85;

    // Gentle spatial glide across viewport while scrolling
    assembly.position.x = (isNarrow ? 0.3 : 1.75) - smoothScroll * (isNarrow ? 0.6 : 3.2);
    assembly.position.y = 0.25 - smoothScroll * 0.65 + Math.sin(elapsed * 0.8) * 0.08 * motionScale;
    assembly.position.z = -Math.sin(smoothScroll * Math.PI) * 1.1;
    assembly.scale.setScalar(morphScale);

    coreMesh.rotation.y = -elapsed * 0.42 * motionScale;
    coreMesh.rotation.x = elapsed * 0.28 * motionScale;
    cageMesh.rotation.y = elapsed * 0.22 * motionScale;
    capsuleOrbit.rotation.z = elapsed * 0.25 * motionScale + smoothScroll * 1.4;

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  animate();
}

initThreeScene();
