// 1. Scroll Reveal Animation const reveals = document.querySelectorAll('.reveal'); const observer = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('active'); } }); }, { threshold: 0.15 });

reveals.forEach((el) => observer.observe(el));

// 2. Three.js 3D Floating Pickle Jar & Spice Particles window.addEventListener('DOMContentLoaded', () => { const canvas = document.getElementById('bg-canvas'); if (!canvas || typeof THREE === 'undefined') return;

const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000); camera.position.z = 6;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); renderer.setSize(window.innerWidth, window.innerHeight); renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Lights const ambientLight = new THREE.AmbientLight(0xffdfb3, 0.7); scene.add(ambientLight); const pointLight = new THREE.PointLight(0xff8c42, 1.5, 50); pointLight.position.set(5, 5, 5); scene.add(pointLight);

// Pickle Jar Group const jarGroup = new THREE.Group(); const bodyGeo = new THREE.CylinderGeometry(1.1, 1.15, 2.4, 32); const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0xb33a17, roughness: 0.2, metalness: 0.1, clearcoat: 1.0, clearcoatRoughness: 0.1 }); const jarBody = new THREE.Mesh(bodyGeo, bodyMat); jarGroup.add(jarBody);

// Jar Lid const lidGeo = new THREE.CylinderGeometry(0.95, 0.95, 0.4, 32); const lidMat = new THREE.MeshStandardMaterial({ color: 0xf4a261, metalness: 0.6, roughness: 0.3 }); const jarLid = new THREE.Mesh(lidGeo, lidMat); jarLid.position.y = 1.4; jarGroup.add(jarLid);

jarGroup.position.set(1.8, 0, 0); scene.add(jarGroup);

// Spice Particles const particleCount = 180; const positions = new Float32Array(particleCount * 3); for (let i = 0; i < particleCount * 3; i++) { positions[i] = (Math.random() - 0.5) * 18; } const particleGeo = new THREE.BufferGeometry(); particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3)); const particleMat = new THREE.PointsMaterial({ color: 0xf4a261, size: 0.08, transparent: true, opacity: 0.8 }); const particles = new THREE.Points(particleGeo, particleMat); scene.add(particles);

// Scroll-linked motion let scrollY = window.scrollY; window.addEventListener('scroll', () => { scrollY = window.scrollY; });

window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });

function animate() { requestAnimationFrame(animate); const t = Date.now() * 0.001; jarGroup.rotation.y = t * 0.4 + scrollY * 0.003; jarGroup.rotation.x = Math.sin(t * 0.5) * 0.1 + scrollY * 0.0005; jarGroup.position.y = Math.sin(t) * 0.25; particles.rotation.y = -t * 0.05; renderer.render(scene, camera); } animate();

// Order button action const orderBtn = document.getElementById('orderBtn'); if (orderBtn) { orderBtn.addEventListener('click', () => { alert('ఆర్డర్ కోసం WhatsApp లేదా కాల్ చేయండి!'); }); } });
