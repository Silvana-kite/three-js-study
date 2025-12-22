import * as THREE from "three";
import * as dat from "dat.gui";
const scene = new THREE.Scene();
 
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;
 
const canvas = document.createElement("canvas");
document.body.appendChild(canvas);
 
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
 
window.addEventListener("resize", () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
});
 
// const geometry = new THREE.BoxGeometry();
const shape = new THREE.Shape();
shape.moveTo(0, 0); // 移动到起点
shape.lineTo(0, 5); // 画一条线到 (0, 5)
shape.lineTo(5, 5);
shape.lineTo(5, 0);
shape.lineTo(0, 0); // 闭合路径
// const shapeGeometry = new THREE.ShapeGeometry(shape);
 
// const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
 
// // const cube = new THREE.Mesh(geometry, material);
// const cube = new THREE.Mesh(shapeGeometry, material);
// scene.add(cube);

/* const extrudeSettings = {
  depth: 2, // 拉伸深度
  bevelEnabled: true, // 是否启用斜角
  bevelThickness: 0.5, // 斜角厚度
  bevelSize: 0.5, // 斜角大小
  bevelSegments: 5, // 斜角段数
};
 
const extrudeGeometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
const extrudeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const extrudeMesh = new THREE.Mesh(extrudeGeometry, extrudeMaterial);
scene.add(extrudeMesh); */

const shapeWithHole = new THREE.Shape();
shapeWithHole.moveTo(0, 0);
shapeWithHole.lineTo(0, 10);
shapeWithHole.lineTo(10, 10);
shapeWithHole.lineTo(10, 0);
shapeWithHole.lineTo(0, 0);
 
// 添加一个孔
const hole = new THREE.Path();
hole.moveTo(3, 3);
hole.lineTo(3, 7);
hole.lineTo(7, 7);
hole.lineTo(7, 3);
hole.lineTo(3, 3);
 
// 将孔洞添加到形状
shapeWithHole.holes.push(hole);
 
const shapeWithHoleGeometry = new THREE.ShapeGeometry(shapeWithHole);
const shapeWithHoleMaterial = new THREE.MeshBasicMaterial({ color: 0x0000ff, side: THREE.DoubleSide });
const shapeWithHoleMesh = new THREE.Mesh(shapeWithHoleGeometry, shapeWithHoleMaterial);
scene.add(shapeWithHoleMesh);

function animate() {
  requestAnimationFrame(animate);
 
  // cube.rotation.x += 0.01;
 
  // cube.rotation.y += 0.01;
 
  renderer.render(scene, camera);
}
 
animate();