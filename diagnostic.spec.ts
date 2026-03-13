import { test, expect } from '@playwright/test';

test('inspect hero geometries', async ({ page }) => {
    await page.goto('http://localhost:3000');

    // Wait for elements to be present
    await page.waitForSelector('.Hero_uiBottomBar__zN8V7'); // Will use generic selector

    // Evaluate geometry in browser
    const metrics = await page.evaluate(() => {
        const getMetrics = (selector) => {
            const el = document.querySelector(selector);
            if (!el) return null;
            const rect = el.getBoundingClientRect();
            return {
                width: rect.width,
                height: rect.height,
                top: rect.top,
                bottom: rect.bottom,
                windowInnerHeight: window.innerHeight,
                position: window.getComputedStyle(el).position,
                bottom_css: window.getComputedStyle(el).bottom
            };
        };

        // We need to use partial match since CSS modules hash the class names
        const bottomBarParent = document.querySelector('[class^="Hero_uiBottomBar"]');
        const collectionBottom = document.querySelector('[class^="Hero_uiCollectionBottom"]');
        const overlay = document.querySelector('[class^="Hero_uiOverlay"]');

        return {
            windowHeight: window.innerHeight,
            overlay: overlay ? overlay.getBoundingClientRect() : null,
            bottomBarParent: bottomBarParent ? {
                rect: bottomBarParent.getBoundingClientRect(),
                css: {
                    position: window.getComputedStyle(bottomBarParent).position,
                    bottom: window.getComputedStyle(bottomBarParent).bottom
                }
            } : null,
            collectionBottom: collectionBottom ? {
                rect: collectionBottom.getBoundingClientRect(),
                css: {
                    position: window.getComputedStyle(collectionBottom).position,
                    bottom: window.getComputedStyle(collectionBottom).bottom
                }
            } : null
        };
    });

    console.log(JSON.stringify(metrics, null, 2));
});
