import * as THREE from "three";

// /* 创建场景 */
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeeeeee);

// 添加光源
const light = new THREE.DirectionalLight(0xfff, 1);
scene.add(light);

// 创建多个立方体，分布在不同的深度
const geometry = new THREE.BoxGeometry(1,1,1);
const materia = new THREE.MeshStandardMaterial({color: 0x0077ff});

const cubes = [];
for (let i = -10; i<=10;i++){
  const cube = new THREE.Mesh(geometry, materia);
  cube.position.set(i,Math.sin(i * 0.5) * 5, i *5);
  scene.add(cube);
  cubes.push(cube);
}


// 添加地面辅助线
const gridHelper = new THREE.GridHelper(20,20);
scene.add(gridHelper);

// 创建渲染器
const renderer = new THREE.WebGLRenderer({antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// 创建透视相机
const aspect = window.innerWidth / window.innerHeight;
const perspectiveCamera = new THREE.PerspectiveCamera(75,aspect,0.1, 1000);
perspectiveCamera.position.set(10,10,30);
perspectiveCamera.lookAt(0,0,0);

// 创建正交相机
const orthographicCamera = new THREE.OrthographicCamera(-10* aspect,10*aspect,10,-10,0.1,1000);
orthographicCamera.position.set(10,10,30);
orthographicCamera.lookAt(0,0,0);

// 设置当前相机为透视相机
let currentCamera = perspectiveCamera;

// 切换相机事件
document.addEventListener("keydown", (event) => {
  if (event.key === "1") {
    currentCamera = perspectiveCamera;
  } else if (event.key === "2") {
    currentCamera = orthographicCamera;
  }
})

// 动画循环
function animate() {
  requestAnimationFrame(animate);

  cubes.forEach((cube) => {
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
  })

  renderer.render(scene, currentCamera);
}

animate()