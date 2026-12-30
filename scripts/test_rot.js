import * as THREE from 'three';
import fs from 'fs';

// Read glTF JSON
const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

// ARM_R matrix
const armMatrixArray = json.nodes[30].matrix;
const armMatrix = new THREE.Matrix4().fromArray(armMatrixArray);
const position = new THREE.Vector3();
const quaternion = new THREE.Quaternion();
const scale = new THREE.Vector3();
armMatrix.decompose(position, quaternion, scale);

const euler = new THREE.Euler().setFromQuaternion(quaternion);
console.log("ARM_R Base Euler:", euler.x, euler.y, euler.z);

// Let's test rotating Z by -Math.PI / 1.8
let e1 = new THREE.Euler(euler.x, euler.y, euler.z - Math.PI/1.8);
console.log("-Z rotation:", e1.x, e1.y, e1.z);

let e2 = new THREE.Euler(euler.x, euler.y, euler.z + Math.PI/1.8);
console.log("+Z rotation:", e2.x, e2.y, e2.z);

let e3 = new THREE.Euler(euler.x - Math.PI/2, euler.y, euler.z);
console.log("-X rotation:", e3.x, e3.y, e3.z);

let e4 = new THREE.Euler(euler.x + Math.PI/2, euler.y, euler.z);
console.log("+X rotation:", e4.x, e4.y, e4.z);
