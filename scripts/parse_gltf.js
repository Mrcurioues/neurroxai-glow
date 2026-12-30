import fs from 'fs';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// read raw GLB file and print node transforms
const buffer = fs.readFileSync('public/robot.glb');

// We have to use a polyfill or something to run GLTFLoader in node.
// Instead, let's just parse the json chunk from the GLB.
const magic = buffer.readUInt32LE(0);
const version = buffer.readUInt32LE(4);
const length = buffer.readUInt32LE(8);
const chunk0Length = buffer.readUInt32LE(12);
const chunk0Type = buffer.readUInt32LE(16);

if (chunk0Type === 0x4E4F534A) { // 'JSON'
  const jsonString = buffer.toString('utf8', 20, 20 + chunk0Length);
  const gltf = JSON.parse(jsonString);
  
  gltf.nodes.forEach((node, i) => {
    if (node.name === 'HAND_R' || node.name === 'Hand_L' || node.name === 'Forearm_R' || node.name === 'Forearm_L') {
      console.log(`Node ${i}: ${node.name}`);
      if (node.translation) console.log('  T:', node.translation);
      if (node.rotation) console.log('  R:', node.rotation);
      if (node.scale) console.log('  S:', node.scale);
    }
  });
}
