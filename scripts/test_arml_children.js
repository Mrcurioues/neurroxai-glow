import * as THREE from 'three';
import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

[31, 32, 33, 34].forEach(idx => {
  const node = json.nodes[idx];
  console.log(node.name, "matrix:", node.matrix);
});
