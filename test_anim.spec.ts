import { test } from '@playwright/test';
test('get anim info', async ({ page }) => {
  page.on('console', msg => console.log(msg.text()));
  await page.goto('http://localhost:8080/');
  await page.waitForTimeout(5000);
});
