import { test } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:23418';

test.describe('Screenshot Capture for Documentation', () => {
  test('Capture Homepage', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);
    await page.screenshot({ path: 'test-results/homepage.png', fullPage: true });
    console.log('Homepage screenshot captured');
  });

  test('Capture Service Page', async ({ page }) => {
    await page.goto(`${BASE_URL}/services/title-loans`);
    await page.screenshot({ path: 'test-results/service-page.png', fullPage: true });
    console.log('Service page screenshot captured');
  });

  test('Capture State Page', async ({ page }) => {
    await page.goto(`${BASE_URL}/locations/california`);
    await page.screenshot({ path: 'test-results/state-page.png', fullPage: true });
    console.log('State page screenshot captured');
  });

  test('Capture City Page', async ({ page }) => {
    await page.goto(`${BASE_URL}/locations/california/los-angeles`);
    await page.screenshot({ path: 'test-results/city-page.png', fullPage: true });
    console.log('City page screenshot captured');
  });

  test('Capture Mobile Homepage', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/`);
    await page.screenshot({ path: 'test-results/homepage-mobile.png', fullPage: true });
    console.log('Mobile homepage screenshot captured');
  });

  test('Capture Mobile City Page', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/locations/florida/miami`);
    await page.screenshot({ path: 'test-results/city-page-mobile.png', fullPage: true });
    console.log('Mobile city page screenshot captured');
  });
});
