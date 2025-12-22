import * as THREE from "three";

// /* 创建场景 */
const scene = new THREE.Scene();

// 创建相机
const camera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight, 0.1, 1000);
// 调整相机位置，更好地观察x轴上排列的几何体
camera.position.set(15, 10, 20);
camera.lookAt(5, 0, 0);

// 创建画布元素
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);

// 创建渲染器
const renderer = new THREE.WebGLRenderer({canvas, antialias: true});
renderer.setSize(window.innerWidth, window.innerHeight);
// 设置背景色
renderer.setClearColor(0xf0f0f0);

// 添加光源
const light = new THREE.DirectionalLight(0xffffff, 1.5);
light.position.set(10, 15, 10);
scene.add(light);

// 添加环境光
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
scene.add(ambientLight);

// 处理窗口大小调整
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
})


// 实现所有要求的几何体
const geometries = [
  // BoxGeometry - 立方体
  { geometry: new THREE.BoxGeometry(2, 2, 2), material: new THREE.MeshStandardMaterial({ color: 0x00ff00 }), name: 'box' },
  // SphereGeometry - 球体
  { geometry: new THREE.SphereGeometry(1.5, 32, 32), material: new THREE.MeshStandardMaterial({ color: 0x0000ff }), name: 'sphere' },
  // CylinderGeometry - 圆柱体
  { geometry: new THREE.CylinderGeometry(1, 1, 3, 32), material: new THREE.MeshStandardMaterial({ color: 0xff0000 }), name: 'cylinder' },
  // PlaneGeometry - 平面
  { geometry: new THREE.PlaneGeometry(3, 3), material: new THREE.MeshStandardMaterial({ color: 0xffff00, side: THREE.DoubleSide }), name: 'plane' },
  // TorusGeometry - 圆环
  { geometry: new THREE.TorusGeometry(1.5, 0.5, 16, 100), material: new THREE.MeshStandardMaterial({ color: 0xff00ff }), name: 'torus' },
  // ConeGeometry - 圆锥体
  { geometry: new THREE.ConeGeometry(1.5, 3, 32), material: new THREE.MeshStandardMaterial({ color: 0x00ffff }), name: 'cone' },
  // Custom Geometry - 自定义几何体
  {
    geometry: (() => {
      const geometry = new THREE.BufferGeometry();
      // 创建顶点数据
      const vertices = new Float32Array([
        // 四面体的四个顶点
        0,  1,  0,  // 顶点 0
        -1, -1,  1,  // 顶点 1
        1, -1,  1,  // 顶点 2
        0, -1, -1   // 顶点 3
      ]);
      // 创建面数据
      const indices = new Uint16Array([
        0, 1, 2,
        0, 2, 3,
        0, 3, 1,
        1, 3, 2
      ]);
      // 设置几何体属性
      geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
      geometry.setIndex(new THREE.BufferAttribute(indices, 1));
      geometry.computeVertexNormals();
      return geometry;
    })(),
    material: new THREE.MeshStandardMaterial({ color: 0x884422, flatShading: true }),
    name: 'custom'
  }
];

// 添加所有几何体到场景中
geometries.forEach((item, index) => {
  const mesh = new THREE.Mesh(item.geometry, item.material);
  // 调整位置，让几何体在场景中均匀分布
  mesh.position.set(index * 4 - 10, 0, 0);
  // 为平面旋转一下，使其可见
  if (item.name === 'plane') {
    mesh.rotation.x = Math.PI / 2;
  }
  scene.add(mesh);
});

// 渲染
renderer.render(scene, camera);

// 动画
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();