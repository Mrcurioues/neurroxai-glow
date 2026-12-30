import fs from 'fs';
const data = fs.readFileSync('public/robot.glb');
// extremely crude GLB parser to find strings
const str = data.toString('utf8');
const names = ['HAND_R', 'Hand_L', 'Hand Down', 'ARM_R', 'Arm_L', 'Forearm_R'];
names.forEach(n => {
  console.log(n, str.includes(n));
});
