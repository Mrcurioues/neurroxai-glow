import fs from 'fs';

const buffer = fs.readFileSync('public/robot.glb');
const chunkLength = buffer.readUInt32LE(12);
const jsonBuffer = buffer.slice(20, 20 + chunkLength);
const json = JSON.parse(jsonBuffer.toString('utf8'));

json.nodes.forEach((n, i) => {
    if (n.children) {
        console.log(`Node ${i} (${n.name}) children: ${n.children.map(c => json.nodes[c].name)}`);
    }
});
