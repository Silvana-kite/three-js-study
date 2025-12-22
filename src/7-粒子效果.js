import * as THREE from 'three';

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1 ,1000);
camera.position.z = 5;


const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

//  添加粒子系统
const particlesGeometry = new THREE.BufferGeometry();
const particlesCount = 5000;
// 为每个粒子生成随机位置
const positions = new Float32Array(particlesCount * 3);
for (let i = 0; i < particlesCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 10;
}
// 将位置信息添加到粒子几何体中
particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
// 创建粒子材质
const particlesMaterial = new THREE.PointsMaterial({
  color: 0xffffff,
  size: 0.1
})
// 创建粒子系统
const particles = new THREE.Points(particlesGeometry, particlesMaterial);
scene.add(particles);

function animate() {
  requestAnimationFrame(animate);
 
  // 粒子旋转
  particles.rotation.y += 0.002;
 
  renderer.render(scene, camera);
}
 
animate();