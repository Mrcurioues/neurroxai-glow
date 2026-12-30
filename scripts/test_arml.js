import * as THREE from 'three';
import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

const armL = json.nodes[35]; // ARM_L
console.log("ARM_L translation:", armL.translation);
console.log("ARM_L rotation:", armL.rotation);
console.log("ARM_L scale:", armL.scale);
console.log("ARM_L matrix:", armL.matrix);

