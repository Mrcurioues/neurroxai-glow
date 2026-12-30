import * as THREE from 'three';
import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

console.log("RoBOT scale:", json.nodes[36].scale);
console.log("Scene scale:", json.nodes[39].scale);
