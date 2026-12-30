import fs from 'fs';
const buffer = fs.readFileSync('public/robot.glb');
const chunk0Length = buffer.readUInt32LE(12);
const jsonString = buffer.toString('utf8', 20, 20 + chunk0Length);
const gltf = JSON.parse(jsonString);

gltf.animations.forEach((anim, i) => {
  console.log(`Animation ${i}: ${anim.name}`);
  anim.channels.forEach(ch => {
    const targetNode = gltf.nodes[ch.target.node];
    if (targetNode.name === 'HAND_R' || targetNode.name === 'Hand_L') {
      console.log(`  animates ${targetNode.name} property: ${ch.target.path}`);
    }
  });
});
