import * as THREE from "three";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/ window.innerHeight, 0.1,1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const ambientLight = new THREE.AmbientLight(0xffffff);
scene.add(ambientLight);

const geometry = new THREE.BoxGeometry();
const originalColor = 0x00ff00;
const material = new THREE.MeshBasicMaterial(
  {color: originalColor}
)
const cube = new THREE.Mesh(geometry, material);
cube.position.set(0,0,0);
scene.add(cube);

const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onMouseMove(e) {
  mouse.x = (e.clientX / renderer.domElement.offsetWidth) * 2 - 1;
  mouse.y = -(e.clientY / renderer.domElement.offsetHeight) * 2 + 1;
}

let previousIntersected = null;
 
function animate() {
  requestAnimationFrame(animate);
 
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(scene.children, true);
 
  if (previousIntersected && (!intersects.length || previousIntersected !== intersects[0].object)) {
    previousIntersected.material.color.setHex(originalColor);
    previousIntersected = null;
  }
 
  if (intersects.length > 0) {
    const intersectedObject = intersects[0].object;
    if (previousIntersected !== intersectedObject) {
      intersectedObject.material.color.setHex(0xff0000);
      previousIntersected = intersectedObject;
    }
  }
 
  renderer.render(scene, camera);
}

animate();
renderer.domElement.addEventListener("mousemove", onMouseMove, false);