import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass";
import { OutlinePass } from "three/examples/jsm/postprocessing/OutlinePass";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x333333);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;




const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

const composer = new EffectComposer(renderer);
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

const outlinePass = new OutlinePass(new THREE.Vector2(window.innerWidth, window.innerHeight), scene, camera);
outlinePass.edgeStrength = 3; // 边缘强度
outlinePass.edgeGlow = 1; // 发光强度
outlinePass.edgeThickness = 1; // 边缘厚度
outlinePass.pulsePeriod = 0; // 脉冲周期
outlinePass.visibleEdgeColor.set("#ffffff"); // 可见边缘颜色
outlinePass.hiddenEdgeColor.set("#190a05"); // 被遮挡边缘的颜色
composer.addPass(outlinePass);

const geometries = [new THREE.BoxGeometry(), new THREE.SphereGeometry(0.5, 32, 32), new THREE.ConeGeometry(0.5, 1, 32)];
 
const materials = [
  new THREE.MeshPhongMaterial({ color: 0xff0000 }),
  new THREE.MeshPhongMaterial({ color: 0x00ff00 }),
  new THREE.MeshPhongMaterial({ color: 0x0000ff }),
];
 
const meshes = [];
 
// 创建多个物体并随机分布
for (let i = 0; i < 3; i++) {
  const mesh = new THREE.Mesh(geometries[i], materials[i]);
  mesh.position.set((Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4, (Math.random() - 0.5) * 4);
  scene.add(mesh);
  meshes.push(mesh);
}


const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
 
const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(5, 5, 5);
scene.add(directionalLight);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseMove(event) {
    // 将鼠标位置归一化为设备坐标。x 和 y 的范围是 (-1 to +1)
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
   
    // 更新射线投射器：从相机到鼠标所在点
    raycaster.setFromCamera(mouse, camera);
   
    // 计算射线与物体的焦点
    const intersects = raycaster.intersectObjects(meshes);
   
    if (intersects.length > 0) {
      // 选中第一个相交的物体
      outlinePass.selectedObjects = [intersects[0].object];
    } else {
      // 没有相交的物体，则清空选中
      outlinePass.selectedObjects = [];
    }
  }
  window.addEventListener("mousemove", onMouseMove);

  function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
   
    renderer.setSize(window.innerWidth, window.innerHeight);
    composer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", onWindowResize);


  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    composer.render(); // 使用 composer 来进行后期处理渲染
  }
   
  animate();