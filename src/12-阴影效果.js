import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
 
// 创建场景
const scene = new THREE.Scene();
 
// 创建相机
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
 
// 创建渲染器
const renderer = new THREE.WebGLRenderer();
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap; // 使用软阴影类型
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
 
// 创建光源（平行光，模拟阳光）
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
// 设置光源与阴影
directionalLight.castShadow = true;
// 调整阴影分辨率
directionalLight.shadow.mapSize.width = 1024; // 阴影贴图的宽度
directionalLight.shadow.mapSize.height = 1024; // 阴影贴图的高度
 
// 调整阴影的近裁剪面和远裁剪面
directionalLight.shadow.camera.near = 0.1;
directionalLight.shadow.camera.far = 100;
scene.add(directionalLight);
 
// 增加环境光
const ambientLight = new THREE.AmbientLight(0x404040); // 环境光
scene.add(ambientLight);
 
// 创建球体
const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({ color: 0x0077ff });
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.y = 1; // 设置球体位置
// 物体投射阴影（Casting Shadows）
sphere.castShadow = true;
scene.add(sphere);
 
// 创建地面
const planeGeometry = new THREE.PlaneGeometry(10, 10);
const planeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2; // 使平面水平
plane.position.y = -2; // 设置平面位置
// 地面接收阴影（Receiving Shadows）
plane.receiveShadow = true;
scene.add(plane);
 
// 增加控制器
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; // 启用阻尼效果
 
// 渲染循环
function animate() {
  requestAnimationFrame(animate);
  controls.update(); // 更新控制器
  renderer.render(scene, camera);
}
 
animate();