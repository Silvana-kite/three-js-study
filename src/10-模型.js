import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
 
// 创建场景
const scene = new THREE.Scene();
 
// 创建相机
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1, 3);
 
// 创建渲染器
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
 
// 添加光源
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 5, 5);
scene.add(light);
 
const loader = new GLTFLoader();
loader.load(
  "/src/car/scene.gltf",
  (gltf) => {
    const model = gltf.scene;
    model.position.set(0, 0, 0); // 设置模型位置
    model.scale.set(0.5, 0.5, 0.5); // 缩放模型大小
    scene.add(model);
  },
  (xhr) => {
    console.log(`模型加载进度：${(xhr.loaded / xhr.total) * 100}%`);
  },
  (error) => {
    // 加载错误回调
    console.error("模型加载出错：", error);
  }
)

// 渲染循环
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();