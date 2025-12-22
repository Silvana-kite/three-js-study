// 引入 Three.js 基础模块
import * as THREE from "three";
// 创建场景
const scene = new THREE.Scene();
 
// 创建相机 (视角：45度，宽高比，近裁剪面，远裁剪面)
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5; // 设置相机位置
 
// 创建渲染器
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight); // 设置渲染器大小
document.body.appendChild(renderer.domElement); // 将渲染器添加到页面中
 
// 创建球体
const geometry = new THREE.SphereGeometry(1, 32, 32); // 球体几何体
const material = new THREE.MeshStandardMaterial({ color: '#E63E31' }); // 球体材质，使用标准材质
const sphere = new THREE.Mesh(geometry, material); // 创建球体网格
scene.add(sphere); // 将球体添加到场景中

// 环境光（Ambient Light）
const ambientLight = new THREE.AmbientLight("#fff", 1);
scene.add(ambientLight);

// 平行光（Directional Light）
const directionalLight = new THREE.DirectionalLight("#fff", 10);
directionalLight.position.set(10,10,10);
scene.add(directionalLight);
 
// 点光源（Point Light）
const pointLight = new THREE.PointLight('#03DE6D', 300, 0);
pointLight.position.set(5,5,5);
scene.add(pointLight);

// 聚光灯（Spot Light）
const spotLight = new THREE.SpotLight(0xffffff, 1);
spotLight.position.set(10,10,10)
spotLight.target = scene;
scene.add(spotLight);

renderer.render(scene, camera);