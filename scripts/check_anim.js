import fs from 'fs';
const buffer = fs.readFileSync('public/robot.glb');
const chunk0Length = buffer.readUInt32LE(12);
const jsonString = buffer.toString('utf8', 20, 20 + chunk0Length);
const gltf = JSON.parse(jsonString);
console.log(Object.keys(gltf));
if (gltf.animations) {
  console.log(gltf.animations.length);
}
