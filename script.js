import * as THREE from 'three';

// Interactive 3D coffee cup — drag to rotate, scroll to zoom.
const canvas = document.querySelector('#coffee-scene');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
camera.position.set(0, 1.2, 7.2);

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

scene.add(new THREE.HemisphereLight(0xffe4c4, 0x24130d, 2.1));
const keyLight = new THREE.DirectionalLight(0xffd0a1, 3.2);
keyLight.position.set(4, 6, 5);
keyLight.castShadow = true;
scene.add(keyLight);
const rimLight = new THREE.PointLight(0xd87942, 35, 12);
rimLight.position.set(-3, 1, -2);
scene.add(rimLight);

const cup = new THREE.Group();
scene.add(cup);

const ceramic = new THREE.MeshStandardMaterial({ color: 0xe9d9c5, roughness: 0.22, metalness: 0.04 });
const darkCoffee = new THREE.MeshStandardMaterial({ color: 0x32170d, roughness: 0.18 });
const gold = new THREE.MeshStandardMaterial({ color: 0xb87943, metalness: 0.72, roughness: 0.23 });

// Tapered cup body, saucer and coffee surface.
const cupGeometry = new THREE.CylinderGeometry(1.05, 0.78, 1.45, 96, 1, true);
const cupBody = new THREE.Mesh(cupGeometry, ceramic);
cupBody.position.y = 0.15;
cupBody.castShadow = true;
cup.add(cupBody);

const bottom = new THREE.Mesh(new THREE.CircleGeometry(0.78, 96), ceramic);
bottom.rotation.x = -Math.PI / 2;
bottom.position.y = -0.575;
cup.add(bottom);

const coffee = new THREE.Mesh(new THREE.CircleGeometry(1.035, 96), darkCoffee);
coffee.rotation.x = -Math.PI / 2;
coffee.position.y = 0.88;
cup.add(coffee);

const rim = new THREE.Mesh(new THREE.TorusGeometry(1.045, 0.055, 16, 100), gold);
rim.rotation.x = Math.PI / 2;
rim.position.y = 0.89;
cup.add(rim);

const handle = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.105, 24, 80), ceramic);
handle.position.set(1.12, 0.2, 0);
handle.rotation.y = Math.PI / 2;
cup.add(handle);

const saucer = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.35, 0.12, 96), ceramic);
saucer.position.y = -0.68;
saucer.receiveShadow = true;
cup.add(saucer);

const saucerLine = new THREE.Mesh(new THREE.TorusGeometry(1.37, 0.018, 12, 100), gold);
saucerLine.rotation.x = Math.PI / 2;
saucerLine.position.y = -0.60;
cup.add(saucerLine);

// Coffee crema detail.
const crema = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 12, 60), new THREE.MeshStandardMaterial({color:0xb87943, roughness:0.5}));
crema.rotation.x = Math.PI / 2;
crema.position.set(-0.18, 0.895, 0.1);
cup.add(crema);

const platform = new THREE.Mesh(new THREE.CircleGeometry(2.25, 80), new THREE.MeshBasicMaterial({color:0x8e5736, transparent:true, opacity:0.08}));
platform.rotation.x = -Math.PI/2;
platform.position.y = -0.78;
scene.add(platform);

let pointerDown = false, previousX = 0, previousY = 0, targetRotationY = -0.35, targetRotationX = 0;
canvas.addEventListener('pointerdown', e => { pointerDown = true; previousX = e.clientX; previousY = e.clientY; canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointerup', () => pointerDown = false);
canvas.addEventListener('pointermove', e => {
  if (!pointerDown) return;
  targetRotationY += (e.clientX - previousX) * 0.008;
  targetRotationX += (e.clientY - previousY) * 0.004;
  targetRotationX = Math.max(-0.35, Math.min(0.35, targetRotationX));
  previousX = e.clientX; previousY = e.clientY;
});
canvas.addEventListener('wheel', e => { camera.position.z = Math.max(5.4, Math.min(9, camera.position.z + e.deltaY * 0.004)); }, {passive:true});

function resize() {
  const width = canvas.clientWidth, height = canvas.clientHeight;
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  cup.rotation.y += (targetRotationY - cup.rotation.y) * 0.06;
  cup.rotation.x += (targetRotationX - cup.rotation.x) * 0.06;
  if (!pointerDown) targetRotationY += 0.0015;
  cup.position.y = Math.sin(t * 1.1) * 0.09;
  renderer.render(scene, camera);
}
animate();

// Mobile navigation.
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(opened));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
