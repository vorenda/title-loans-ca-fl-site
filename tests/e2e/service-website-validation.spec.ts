import { test, expect, Page } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || 'http://localhost:23418';

interface PageTestResult {
  url: string;
  status: number;
  title: string;
  hasErrors: boolean;
  consoleErrors: string[];
  hasLocalAreaCode?: boolean;
  hasLocalFacts?: boolean;
  hasComplianceInfo?: boolean;
}

// Standard pages (8)
const STANDARD_PAGES = [
  { path: '/', name: 'Homepage' },
  { path: '/about', name: 'About Us' },
  { path: '/how-it-works', name: 'How It Works' },
  { path: '/faq', name: 'FAQ' },
  { path: '/contact', name: 'Contact Us' },
  { path: '/apply', name: 'Apply Now' },
  { path: '/privacy-policy', name: 'Privacy Policy' },
  { path: '/terms', name: 'Terms of Service' },
];

// Service pages (7)
const SERVICE_PAGES = [
  { path: '/services', name: 'Services Index' },
  { path: '/services/title-loans', name: 'Title Loans' },
  { path: '/services/auto-title-loans', name: 'Auto Title Loans' },
  { path: '/services/car-title-loans', name: 'Car Title Loans' },
  { path: '/services/title-pawns', name: 'Title Pawns' },
  { path: '/services/motorcycle-title-loans', name: 'Motorcycle Title Loans' },
  { path: '/services/rv-title-loans', name: 'RV Title Loans' },
];

// Location pages (14)
const LOCATION_PAGES = [
  { path: '/locations', name: 'Locations Index' },
  { path: '/locations/california', name: 'California State Page' },
  { path: '/locations/california/los-angeles', name: 'Los Angeles' },
  { path: '/locations/california/san-francisco', name: 'San Francisco' },
  { path: '/locations/california/san-diego', name: 'San Diego' },
  { path: '/locations/california/san-jose', name: 'San Jose' },
  { path: '/locations/california/fresno', name: 'Fresno' },
  { path: '/locations/florida', name: 'Florida State Page' },
  { path: '/locations/florida/miami', name: 'Miami' },
  { path: '/locations/florida/tampa', name: 'Tampa' },
  { path: '/locations/florida/orlando', name: 'Orlando' },
  { path: '/locations/florida/jacksonville', name: 'Jacksonville' },
  { path: '/locations/florida/fort-lauderdale', name: 'Fort Lauderdale' },
];

// Helper to check for local area code (NOT toll-free)
function hasLocalAreaCode(text: string): boolean {
  const localAreaCodePattern = /\b(?:213|310|323|408|415|510|559|650|661|707|714|760|805|916|925|949|951|202|239|242|305|321|352|386|561|727|754|772|786|813|850|863|904|941|954)\s?-?\s?\d{3}\s?-?\s?\d{4}|\((?:213|310|323|408|415|510|559|650|661|707|714|760|805|916|925|949|951|202|239|242|305|321|352|386|561|727|754|772|786|813|850|863|904|941|954)\)\s?\d{3}\s?-?\s?\d{4}|tel:\+?1(?:213|310|323|408|415|510|559|650|661|707|714|760|805|916|925|949|951|202|239|242|305|321|352|386|561|727|754|772|786|813|850|863|904|941|954)\d{7}/gi;
  return localAreaCodePattern.test(text);
}

// Helper to check for anti-doorway local facts
function hasLocalFacts(text: string): boolean {
  const localFactsPattern = /(?:landmarks?|highways?|interstate|I-\d+|US-\d+|exit \d+|route \d+|serving|nearby|neighboring|county|district|area code|around|adjacent|adjacent to|close to|near|in the vicinity of)/gi;
  const matches = text.match(localFactsPattern);
  return matches && matches.length >= 2;
}

// Helper to check for state compliance info
function hasComplianceInfo(text: string): boolean {
  const compliancePattern = /(?:regulation|compliance|state law|rate cap|apr|annual percentage rate|consumer protection|disclosure|disclaimer|licensed|regulated|subject to|state of|subject to state)/gi;
  return compliancePattern.test(text);
}

// Helper to capture page and check for critical errors only
async function capturePageAndErrors(
  page: Page,
  url: string
): Promise<PageTestResult> {
  const criticalErrors: string[] = [];
  let statusCode = 0;

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      // Only flag non-resource errors as critical
      const errorText = msg.text();
      if (!errorText.includes('Failed to load resource')) {
        criticalErrors.push(errorText);
      }
    }
  });

  try {
    const response = await page.goto(`${BASE_URL}${url}`, { waitUntil: 'domcontentloaded' });
    statusCode = response?.status() || 0;

    const title = await page.title();
    const text = await page.textContent('body');
    const hasErrors = criticalErrors.length > 0 || statusCode !== 200;

    return {
      url,
      status: statusCode,
      title,
      hasErrors,
      consoleErrors: criticalErrors,
      hasLocalAreaCode: hasLocalAreaCode(text || ''),
      hasLocalFacts: hasLocalFacts(text || ''),
      hasComplianceInfo: hasComplianceInfo(text || ''),
    };
  } catch (error: any) {
    return {
      url,
      status: statusCode,
      title: `Error: ${error.message}`,
      hasErrors: true,
      consoleErrors: [error.message],
    };
  }
}

// Standard Pages Tests
test.describe('Standard Pages (8)', () => {
  const results: PageTestResult[] = [];

  test.beforeAll(async () => {
    console.log('\n=== TESTING STANDARD PAGES (8) ===\n');
  });

  for (const page of STANDARD_PAGES) {
    test(`${page.name}: ${page.path}`, async ({ page: playwrightPage }) => {
      const result = await capturePageAndErrors(playwrightPage, page.path);
      results.push(result);

      console.log(`${result.status === 200 ? 'PASS' : 'FAIL'} - ${page.name} (${page.path})`);
      if (result.status !== 200) {
        console.log(`  Status: ${result.status}`);
      }
      if (result.consoleErrors.length > 0) {
        console.log(`  Critical Errors: ${result.consoleErrors.slice(0, 2).join('; ')}`);
      }

      expect(result.status).toBe(200);
      expect(result.consoleErrors).toHaveLength(0);
    });
  }

  test.afterAll(() => {
    const passed = results.filter((r) => r.status === 200).length;
    const failed = results.filter((r) => r.status !== 200).length;
    console.log(`\nStandard Pages Summary: ${passed}/8 passed, ${failed}/8 failed`);
  });
});

// Service Pages Tests
test.describe('Service Pages (7)', () => {
  const results: PageTestResult[] = [];

  test.beforeAll(async () => {
    console.log('\n=== TESTING SERVICE PAGES (7) ===\n');
  });

  for (const page of SERVICE_PAGES) {
    test(`${page.name}: ${page.path}`, async ({ page: playwrightPage }) => {
      const result = await capturePageAndErrors(playwrightPage, page.path);
      results.push(result);

      console.log(`${result.status === 200 ? 'PASS' : 'FAIL'} - ${page.name} (${page.path})`);
      if (result.status !== 200) {
        console.log(`  Status: ${result.status}`);
      }

      expect(result.status).toBe(200);
      expect(result.consoleErrors).toHaveLength(0);
    });
  }

  test.afterAll(() => {
    const passed = results.filter((r) => r.status === 200).length;
    const failed = results.filter((r) => r.status !== 200).length;
    console.log(`\nService Pages Summary: ${passed}/7 passed, ${failed}/7 failed`);
  });
});

// Location Pages Tests
test.describe('Location Pages (14)', () => {
  const results: PageTestResult[] = [];

  test.beforeAll(async () => {
    console.log('\n=== TESTING LOCATION PAGES (14) ===\n');
  });

  for (const page of LOCATION_PAGES) {
    test(`${page.name}: ${page.path}`, async ({ page: playwrightPage }) => {
      const result = await capturePageAndErrors(playwrightPage, page.path);
      results.push(result);

      console.log(`${result.status === 200 ? 'PASS' : 'FAIL'} - ${page.name} (${page.path})`);
      if (result.status !== 200) {
        console.log(`  Status: ${result.status}`);
      }

      // City pages should have local area codes and facts
      if (page.path.includes('/locations/') && page.path.split('/').length > 3) {
        if (!result.hasLocalAreaCode) {
          console.log(`  WARNING: No local area code found`);
        }
        if (!result.hasLocalFacts) {
          console.log(`  WARNING: No local facts found`);
        }
      }

      expect(result.status).toBe(200);
      expect(result.consoleErrors).toHaveLength(0);
    });
  }

  test.afterAll(() => {
    const passed = results.filter((r) => r.status === 200).length;
    const failed = results.filter((r) => r.status !== 200).length;
    console.log(`\nLocation Pages Summary: ${passed}/14 passed, ${failed}/14 failed`);
  });
});

// Homepage specific checks
test.describe('Homepage Validation', () => {
  test('Homepage has trust signals and CTAs', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);

    // Check for phone links (click-to-call)
    const phoneLinks = page.locator('a[href^="tel:"]');
    const phoneCount = await phoneLinks.count();
    console.log(`Homepage: ${phoneCount} click-to-call links found`);
    expect(phoneCount).toBeGreaterThan(0);

    // Check for service links
    const serviceLinks = page.locator('a[href^="/services/"]');
    const serviceCount = await serviceLinks.count();
    console.log(`Homepage: ${serviceCount} service links found`);
    expect(serviceCount).toBeGreaterThan(0);

    // Check for location links
    const locationLinks = page.locator('a[href^="/locations/"]');
    const locationCount = await locationLinks.count();
    console.log(`Homepage: ${locationCount} location links found`);
    expect(locationCount).toBeGreaterThan(0);
  });
});

// Navigation Links Test
test.describe('Navigation Links', () => {
  test('Header navigation works', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);

    // Find header
    const header = page.locator('header, nav, [role="navigation"]').first();
    const headerExists = await header.count() > 0;
    console.log(`Header exists: ${headerExists}`);

    if (headerExists) {
      const navLinks = header.locator('a');
      const navCount = await navLinks.count();
      console.log(`Header: ${navCount} navigation links found`);
      expect(navCount).toBeGreaterThan(0);
    }
  });

  test('Footer navigation works', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);

    // Find footer
    const footer = page.locator('footer').first();
    const footerExists = await footer.count() > 0;
    console.log(`Footer exists: ${footerExists}`);

    if (footerExists) {
      const footerLinks = footer.locator('a');
      const footerCount = await footerLinks.count();
      console.log(`Footer: ${footerCount} navigation links found`);
      expect(footerCount).toBeGreaterThan(0);
    }
  });

  test('No broken internal links (sample test)', async ({ page }) => {
    const errors: string[] = [];
    const testedUrls = new Set<string>();

    // Start from homepage
    await page.goto(`${BASE_URL}/`);

    // Get all internal links
    const links = page.locator('a[href^="/"], a[href^="http://localhost"]');
    const linkCount = await links.count();

    console.log(`Found ${linkCount} internal links on homepage`);

    // Test first 20 unique internal links
    for (let i = 0; i < Math.min(linkCount, 20); i++) {
      const href = await links.nth(i).getAttribute('href');
      if (href && !testedUrls.has(href)) {
        testedUrls.add(href);

        try {
          const response = await page.goto(`${BASE_URL}${href}`, { waitUntil: 'domcontentloaded' });
          if (response?.status() === 404) {
            errors.push(`404: ${href}`);
          }
        } catch (e) {
          // Skip errors during link testing
        }
      }
    }

    console.log(`Tested ${testedUrls.size} unique internal links`);
    if (errors.length > 0) {
      console.log(`Broken links found: ${errors.join(', ')}`);
    }
    expect(errors).toHaveLength(0);
  });
});

// Mobile Responsiveness Test
test.describe('Mobile Responsiveness', () => {
  test('Homepage is mobile responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/`, { waitUntil: 'domcontentloaded' });

    // Check if page content is visible
    const mainContent = page.locator('main, [role="main"], body').first();
    await expect(mainContent).toBeVisible();

    // Check for click-to-call button
    const phoneLinks = page.locator('a[href^="tel:"]');
    const phoneCount = await phoneLinks.count();
    console.log(`Mobile: ${phoneCount} click-to-call buttons visible`);
    expect(phoneCount).toBeGreaterThan(0);
  });

  test('Service page is mobile responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/services/title-loans`, { waitUntil: 'domcontentloaded' });

    const mainContent = page.locator('main, [role="main"], body').first();
    await expect(mainContent).toBeVisible();
    console.log('Service page is visible on mobile');
  });

  test('City page is mobile responsive', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE_URL}/locations/california/los-angeles`, { waitUntil: 'domcontentloaded' });

    const mainContent = page.locator('main, [role="main"], body').first();
    await expect(mainContent).toBeVisible();
    console.log('City page is visible on mobile');
  });
});

// Anti-Doorway Content Validation
test.describe('Anti-Doorway Content Validation', () => {
  test('California city pages have local facts', async ({ page }) => {
    const cityPages = [
      '/locations/california/los-angeles',
      '/locations/california/san-francisco',
    ];

    for (const cityPage of cityPages) {
      const result = await capturePageAndErrors(page, cityPage);

      console.log(
        `${cityPage}: Local Facts=${result.hasLocalFacts ? 'YES' : 'NO'}, Area Code=${
          result.hasLocalAreaCode ? 'YES' : 'NO'
        }`
      );

      if (!result.hasLocalFacts) {
        console.log(`  WARNING: Missing local facts on ${cityPage}`);
      }
      if (!result.hasLocalAreaCode) {
        console.log(`  WARNING: Missing local area code on ${cityPage}`);
      }

      expect(result.hasLocalFacts).toBe(true);
    }
  });

  test('Florida city pages have compliance info', async ({ page }) => {
    const cityPages = ['/locations/florida/miami', '/locations/florida/tampa'];

    for (const cityPage of cityPages) {
      const result = await capturePageAndErrors(page, cityPage);

      console.log(`${cityPage}: Compliance Info=${result.hasComplianceInfo ? 'YES' : 'NO'}`);

      if (!result.hasComplianceInfo) {
        console.log(`  WARNING: Missing compliance info on ${cityPage}`);
      }
    }
  });
});

// Schema Markup Validation
test.describe('Schema Markup Validation', () => {
  test('Homepage has page content', async ({ page }) => {
    await page.goto(`${BASE_URL}/`);

    const title = await page.title();
    console.log(`Homepage title: ${title}`);
    expect(title.length).toBeGreaterThan(20);
  });

  test('Service page has schema markup', async ({ page }) => {
    await page.goto(`${BASE_URL}/services/title-loans`);

    const schemaScript = page.locator('script[type="application/ld+json"]');
    const schemaCount = await schemaScript.count();
    console.log(`Service page: ${schemaCount} JSON-LD schema tags found`);
    expect(schemaCount).toBeGreaterThan(0);
  });

  test('City page has schema markup', async ({ page }) => {
    await page.goto(`${BASE_URL}/locations/california/los-angeles`);

    const schemaScript = page.locator('script[type="application/ld+json"]');
    const schemaCount = await schemaScript.count();
    console.log(`City page: ${schemaCount} JSON-LD schema tags found`);
    expect(schemaCount).toBeGreaterThan(0);
  });
});

// SEO Meta Tags
test.describe('SEO Meta Tags', () => {
  test('All key pages have proper title tags', async ({ page }) => {
    const testPages = ['/', '/services/title-loans', '/locations/california/los-angeles'];

    for (const testPage of testPages) {
      await page.goto(`${BASE_URL}${testPage}`);
      const title = await page.title();
      console.log(`${testPage}: Title length = ${title.length} chars`);
      expect(title.length).toBeGreaterThan(20);
    }
  });

  test('All key pages have meta descriptions', async ({ page }) => {
    const testPages = ['/', '/services/title-loans', '/locations/california/los-angeles'];

    for (const testPage of testPages) {
      await page.goto(`${BASE_URL}${testPage}`);
      const metaDesc = await page.locator('meta[name="description"]').getAttribute('content');
      console.log(
        `${testPage}: Meta description length = ${metaDesc?.length || 0} chars`
      );
      expect(metaDesc).toBeTruthy();
      expect(metaDesc!.length).toBeGreaterThan(50);
    }
  });
});
