#!/usr/bin/env node

/**
 * Generate Anti-Doorway City Pages for California
 * Writes directly to Payload CMS - Version 3 with correct schema
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load locations data
const locationsFile = fs.readFileSync(path.join(__dirname, 'locations-complete.json'), 'utf-8');
const locationsData = JSON.parse(locationsFile);

// California cities to generate
const CA_CITIES = [
  'los-angeles-ca',
  'san-diego-ca',
  'san-jose-ca',
  'san-francisco-ca',
  'fresno-ca'
];

// California compliance info
const CA_COMPLIANCE = {
  regulatoryBody: 'California DFPI (Department of Financial Protection and Innovation)',
  regulatoryUrl: 'https://dfpi.ca.gov',
  maxApr: '30% per annum',
  minimumLoan: '$2,500',
  allowRollovers: false,
  allowPrepaymentPenalties: false,
  licenseRequired: 'California Financing Law (CFL) License'
};

/**
 * Generate unique anti-doorway directions for each city
 */
function generateDirections(location) {
  const landmarks = location.localFacts.landmarks;
  const highways = location.localFacts.highways;

  const landmark1 = landmarks[0];
  const landmark2 = landmarks[1];
  const highway = highways[0].split(' ')[0]; // Extract "I-405" from "I-405 (San Diego Freeway)"

  return `We are conveniently located right across from ${landmark1} and just down the road from ${landmark2}. If you are taking ${highway}, we are easy to find.`;
}

/**
 * Generate SEO-optimized title
 */
function generateTitle(city, state, landmarks) {
  return `Title Loans in ${city}, ${state} | Fast Cash Near ${landmarks[0]}`;
}

/**
 * Generate SEO-optimized meta description
 */
function generateMetaDescription(city, stateCode, landmarks, areaCode) {
  return `Need cash fast? Visit our ${city} branch near ${landmarks[0]}. Local title loans with same-day approval.`;
}

/**
 * Generate rich text body with anti-doorway content
 */
function generateBody(location, city, state, stateCode, countyName) {
  // Get local landmarks and highways
  const landmarks = location.localFacts.landmarks.slice(0, 3);
  const highways = location.localFacts.highways.slice(0, 2);
  const directions = generateDirections(location);

  // Build rich text HTML content
  const bodyHtml = `
<h1>Fast Title Loans in ${city}, ${state}</h1>

<h2>Where to Find Us in ${city}</h2>
<p>${directions}</p>

<h3>Local Landmarks</h3>
<p>Our branch is conveniently located near these ${city} landmarks:</p>
<ul>
<li>${landmarks[0]}</li>
<li>${landmarks[1]}</li>
<li>${landmarks[2]}</li>
</ul>

<h3>Easy Highway Access</h3>
<p>We're accessible from major highways including ${highways.map(h => h.split(' ')[0]).join(', ')}.</p>

<h2>Title Loans Available in ${city}</h2>
<p>Whether you drive a car, truck, motorcycle, or RV, we can help. ${countyName} residents trust us for quick, fair title loans on a variety of vehicles.</p>

<h3>Why Choose Our ${city} Location?</h3>
<ul>
<li>Same-day approval and funding</li>
<li>No credit check required - we focus on your vehicle's value</li>
<li>Fast, professional application process</li>
<li>Competitive rates</li>
<li>Transparent terms with no hidden fees</li>
</ul>

<h2>California Title Loan Laws and Regulations</h2>
<p>Residents of ${city} and ${countyName} are protected by California's strict consumer lending regulations. Title loans in California are governed by the California Financing Law (CFL), and all lenders must be properly licensed by the Department of Financial Protection and Innovation (DFPI).</p>

<h3>Important California Title Loan Rules</h3>
<ul>
<li><strong>Interest Rate Cap:</strong> ${CA_COMPLIANCE.maxApr} - among the strictest in the nation</li>
<li><strong>Minimum Loan Amount:</strong> ${CA_COMPLIANCE.minimumLoan}</li>
<li><strong>No Rollovers:</strong> You must pay off or refinance after 30 days</li>
<li><strong>No Prepayment Penalties:</strong> Pay off early without extra charges</li>
<li><strong>Full Disclosure Required:</strong> All costs must be provided before signing</li>
<li><strong>Right to Cure:</strong> You have the right to bring your loan current if you fall behind</li>
</ul>

<p><strong>Disclaimer:</strong> This information is for general guidance only and may not reflect the most current legal developments. California lending laws are complex and change frequently. Always review all loan documents carefully before signing. If you have questions about your rights, contact the California DFPI at dfpi.ca.gov or consult with a licensed attorney. This is not legal advice.</p>

<h2>Get Started Today</h2>
<p>Ready to apply for a title loan in ${city}? Our local team is here to help with fast, fair lending solutions.</p>
`;

  return bodyHtml;
}

/**
 * Generate city page content
 */
function generateCityPage(location) {
  const city = location.name;
  const state = 'California';
  const stateCode = location.stateCode;
  const countyName = location.countyName;
  const areaCode = location.localAreaCode;

  const landmarks = location.localFacts.landmarks.slice(0, 2);
  const highways = location.localFacts.highways.slice(0, 2);
  const neighboringTowns = location.localFacts.neighboringTowns.slice(0, 5);

  return {
    city,
    state,
    stateCode,
    areaCode,
    title: generateTitle(city, state, landmarks),
    metaTitle: generateTitle(city, state, landmarks).substring(0, 70),
    metaDescription: generateMetaDescription(city, stateCode, landmarks, areaCode).substring(0, 160),
    body: generateBody(location, city, state, stateCode, countyName),
    landmarks: landmarks.map(l => ({ name: l })),
    highways: highways.map(h => ({ name: h })),
    neighboringTowns: neighboringTowns.map(t => ({ name: t })),
    status: 'published'
  };
}

/**
 * Write or update city page in CMS
 */
async function writeCityPageToCMS(cityPage, city, state) {
  const cmsUrl = 'http://localhost:23418/api/city-pages';

  try {
    const response = await fetch(cmsUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cityPage)
    });

    const result = await response.json();

    if (response.ok && result.doc) {
      const createdId = result.doc.id;
      console.log(`✅ ${city}, ${state} - Created in CMS (ID: ${createdId})`);
      return { success: true, city, state, id: createdId };
    } else if (response.status === 409 || (result.errors && result.errors[0]?.data?.errors?.some(e => e.path === 'slug'))) {
      // Slug conflict - try to find and update
      console.log(`⚠️ ${city}, ${state} - Slug already exists, attempting update...`);

      // Extract slug from city-state format
      const citySlug = city.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const stateSlug = state.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const slug = `${citySlug}-${stateSlug}`;

      // Try to get existing and update
      const getResponse = await fetch(`${cmsUrl}?where[slug][equals]=${slug}`);
      const getResult = await getResponse.json();

      if (getResult.docs && getResult.docs.length > 0) {
        const existingId = getResult.docs[0].id;
        const updateResponse = await fetch(`${cmsUrl}/${existingId}`, {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(cityPage)
        });

        const updateResult = await updateResponse.json();

        if (updateResponse.ok) {
          console.log(`✅ ${city}, ${state} - Updated in CMS (ID: ${existingId})`);
          return { success: true, city, state, id: existingId, action: 'updated' };
        } else {
          console.log(`❌ ${city}, ${state} - Update Error: ${updateResult.message || JSON.stringify(updateResult)}`);
          return { success: false, city, state, error: updateResult };
        }
      } else {
        console.log(`❌ ${city}, ${state} - Could not find existing page to update`);
        return { success: false, city, state, error: 'Page not found for update' };
      }
    } else {
      console.log(`❌ ${city}, ${state} - Error: ${result.message || JSON.stringify(result.errors)}`);
      return { success: false, city, state, error: result };
    }
  } catch (error) {
    console.log(`❌ ${city}, ${state} - Network Error: ${error.message}`);
    return { success: false, city, state, error: error.message };
  }
}

/**
 * Main execution
 */
async function main() {
  console.log('\n========================================');
  console.log('CALIFORNIA ANTI-DOORWAY CITY PAGE GENERATOR');
  console.log('Version 3 - Correct Schema');
  console.log('========================================\n');

  const results = [];

  for (const cityId of CA_CITIES) {
    // Find location data
    const location = locationsData.locations.find(loc => loc.id === cityId);

    if (!location) {
      console.log(`⚠️ Location not found: ${cityId}`);
      continue;
    }

    console.log(`\nGenerating: ${location.name}, ${location.stateCode}`);

    // Generate city page
    const cityPage = generateCityPage(location);

    // Write to CMS
    const result = await writeCityPageToCMS(cityPage, location.name, 'California');
    results.push(result);

    // Small delay between requests
    await new Promise(resolve => setTimeout(resolve, 500));
  }

  // Summary
  console.log('\n========================================');
  console.log('GENERATION COMPLETE');
  console.log('========================================');

  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  console.log(`\nResults: ${successful} successful, ${failed} failed`);
  console.log(`Total: ${results.length}/5 California cities processed\n`);

  if (successful === 5) {
    console.log('✅ All 5 California city pages successfully written to CMS!\n');
  }

  // List what was created
  console.log('Created/Updated pages:');
  results.forEach(r => {
    if (r.success) {
      console.log(`  - ${r.city}, ${r.state} (ID: ${r.id})`);
    }
  });

  process.exit(failed > 0 ? 1 : 0);
}

main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
