import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const jsonString = jsonBuffer.toString('utf8');
const json = JSON.parse(jsonString);

console.log("Nodes containing 'Head' or 'Neck':");
json.nodes.forEach((n, i) => {
    if (n.name && (n.name.includes('Head') || n.name.includes('Neck'))) {
        console.log(i, n.name, "children:", n.children);
    }
});
