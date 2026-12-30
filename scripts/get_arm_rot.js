import fs from 'fs';
const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

const armR = json.nodes.find(n => n.name === 'ARM_R');
console.log("ARM_R:", armR);
