import { chromium } from 'playwright';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:8080/');
  await page.waitForTimeout(2000);
  
  const data = await page.evaluate(() => {
    const scene = window.threeScene;
    if (!scene) return "No scene";
    const handR = scene.getObjectByName('HAND_R');
    const handL = scene.getObjectByName('Hand_L');
    const forearmR = scene.getObjectByName('Forearm_R');
    const forearmL = scene.getObjectByName('Forearm_L');
    
    // We can also get their world positions
    const THREE = window.THREE || { Vector3: function(){ this.x=0;this.y=0;this.z=0; } }; 
    // Wait, THREE is not in window. 
    // We can use MatrixWorld and extract position.
    function getPos(obj) {
        if (!obj) return null;
        const e = obj.matrixWorld.elements;
        return [e[12], e[13], e[14]];
    }
    
    return {
      handR: handR ? { localRot: [handR.rotation.x, handR.rotation.y, handR.rotation.z], worldPos: getPos(handR) } : null,
      handL: handL ? { localRot: [handL.rotation.x, handL.rotation.y, handL.rotation.z], worldPos: getPos(handL) } : null,
      forearmR: forearmR ? { worldPos: getPos(forearmR) } : null,
      forearmL: forearmL ? { worldPos: getPos(forearmL) } : null,
    };
  });
  console.log(JSON.stringify(data, null, 2));
  
  await browser.close();
})();
