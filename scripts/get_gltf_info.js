import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const jsonString = jsonBuffer.toString('utf8');
const json = JSON.parse(jsonString);

console.log(Object.keys(json));
if (json.materials) {
    console.log("Materials:", json.materials.length);
    json.materials.forEach(m => console.log(m.name, m));
} else {
    console.log("No materials array in JSON");
}
