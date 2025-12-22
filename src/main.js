import * as THREE from "three";
import { TransformControls } from "three/examples/jsm/controls/TransformControls.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import "./style.css";
 
// 创建渲染器并设置像素比和尺寸
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
 
// 创建场景与相机
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf0f0f0);
 
const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.01, 30000);
camera.position.set(5, 2.5, 5);
 
// 添加辅助网格与灯光
scene.add(new THREE.GridHelper(5, 10, 0x888888, 0x444444));
scene.add(new THREE.AmbientLight(0xffffff));
 
const light = new THREE.DirectionalLight(0xffffff, 4);
light.position.set(1, 1, 1);
scene.add(light);

// 轨道控制器（OrbitControls）
const orbit = new OrbitControls(camera, renderer.domElement);
orbit.update();
 
// 变换控制器（TransformControls）
const control = new TransformControls(camera, renderer.domElement);
 
// 当TransformControls处于“拖拽”中时，禁止OrbitControls；否则开启
control.addEventListener("dragging-changed", (event) => {
  orbit.enabled = !event.value;
});

// 创建一个立方体网格
const mesh = new THREE.Mesh(
  new THREE.BoxGeometry(), // 默认1x1x1的立方体
  new THREE.MeshLambertMaterial({ color: 0x00ff7f }) // Lambert材质，能与光源有基本的明暗效果
);
scene.add(mesh);
 
// 将变换控制器附着到网格
control.attach(mesh);
scene.add(control.getHelper()); // 添加辅助可视化，让你看到三轴


function render() {
  renderer.render(scene, camera);
}
 
// 任何相机或网格位置的变化都需要触发重绘
orbit.addEventListener("change", render);
control.addEventListener("change", render);
render(); // 初始渲染