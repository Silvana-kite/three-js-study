import * as THREE from 'three';
import {ShaderMaterial} from "three"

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
const particlesShaderMaterial = new ShaderMaterial({
  vertexShader: `
    varying vec3 vColor;
    void main() {
      vColor = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 4.0;
    }
  `,
  fragmentShader: `
    varying vec3 vColor;
    void main() {
      gl_FragColor = vec4(vColor, 1.0);
    }
  `,
})
// 创建粒子系统
const colorfulParticles = new THREE.Points(particlesGeometry, particlesShaderMaterial);
scene.add(colorfulParticles);

function animate() {
  requestAnimationFrame(animate);
 
  // 粒子旋转
  colorfulParticles.rotation.y += 0.002;
 
  renderer.render(scene, camera);
}
 
animate();