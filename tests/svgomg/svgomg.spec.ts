import { test, expect } from '@playwright/test';

/**
 * SVGOMG tests — demonstrates advanced Playwright patterns:
 * - Parallel test execution within a describe block
 * - File download verification
 * - File upload via file chooser
 * - Working with iframes via frameLocator
 * - Waiting for events (download, filechooser)
 */

test.describe.configure({ mode: 'parallel' });

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/svgomg');
});

test.describe('SVGOMG Application', () => {
  test('should display menu items', async ({ page }) => {
    // Verify the main navigation menu has the expected items
    await expect(page.locator('.menu li')).toHaveText([
      'Open SVG',
      'Paste markup',
      'Demo',
      'Contribute',
    ]);
  });

  test.describe('Demo mode', () => {
    test.beforeEach(async ({ page }) => {
      await page.locator('.menu-item >> text=Demo').click();
    });

    test('should display global settings', async ({ page }) => {
      const settings = page.locator('.settings-scroller .global .setting-item-toggle');
      await expect(settings).toHaveText([
        'Show original',
        'Compare gzipped',
        'Prettify markup',
        'Multipass',
      ]);
    });

    test('should download optimized SVG', async ({ page }) => {
      const downloadButton = page.locator('a[title=Download]');
      await expect(downloadButton).toHaveAttribute('href', /blob/);

      // Wait for the download event triggered by clicking
      const [download] = await Promise.all([
        page.waitForEvent('download'),
        downloadButton.click(),
      ]);

      expect(download.suggestedFilename()).toBe('car-lite.svg');
    });
  });

  test('should open an SVG file', async ({ page }) => {
    // Trigger the file chooser dialog and set a file
    const [fileChooser] = await Promise.all([
      page.waitForEvent('filechooser'),
      page.click('text=Open SVG'),
    ]);

    await fileChooser.setFiles({
      name: 'test.svg',
      mimeType: 'image/svg+xml',
      buffer: Buffer.from(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
          '<circle cx="50" cy="50" r="40" fill="red"/>' +
          '</svg>'
      ),
    });

    // Verify the SVG is rendered in the output frame
    const markup = await page
      .frameLocator('.svg-frame')
      .locator('svg')
      .evaluate((svg) => svg.outerHTML);
    expect(markup).toMatch(/<svg.*<\/svg>/);
  });
});
