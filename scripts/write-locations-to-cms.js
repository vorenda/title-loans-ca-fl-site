#!/usr/bin/env node

/**
 * Write cached city locations to Payload CMS
 * Usage: node scripts/write-locations-to-cms.js [API_URL]
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const API_URL = process.argv[2] || 'http://localhost:3000/api';

// Cities to write (5 CA + 5 FL)
const cities = [
  {
    id: 'fresno-ca',
    city: 'Fresno',
    state: 'California',
    stateCode: 'CA',
    areaCode: '559',
  },
  {
    id: 'los-angeles-ca',
    city: 'Los Angeles',
    state: 'California',
    stateCode: 'CA',
    areaCode: '213',
  },
  {
    id: 'san-diego-ca',
    city: 'San Diego',
    state: 'California',
    stateCode: 'CA',
    areaCode: '619',
  },
  {
    id: 'san-francisco-ca',
    city: 'San Francisco',
    state: 'California',
    stateCode: 'CA',
    areaCode: '415',
  },
  {
    id: 'san-jose-ca',
    city: 'San Jose',
    state: 'California',
    stateCode: 'CA',
    areaCode: '408',
  },
  {
    id: 'fort-lauderdale-fl',
    city: 'Fort Lauderdale',
    state: 'Florida',
    stateCode: 'FL',
    areaCode: '954',
  },
  {
    id: 'jacksonville-fl',
    city: 'Jacksonville',
    state: 'Florida',
    stateCode: 'FL',
    areaCode: '904',
  },
  {
    id: 'miami-fl',
    city: 'Miami',
    state: 'Florida',
    stateCode: 'FL',
    areaCode: '305',
  },
  {
    id: 'orlando-fl',
    city: 'Orlando',
    state: 'Florida',
    stateCode: 'FL',
    areaCode: '407',
  },
  {
    id: 'tampa-fl',
    city: 'Tampa',
    state: 'Florida',
    stateCode: 'FL',
    areaCode: '813',
  },
];

// Cache data - this would come from database in real implementation
const cacheData = {
  'fresno-ca': {
    county: 'Fresno County',
    landmarks: [
      'Forestiere Underground Gardens',
      'Fresno Metropolitan Museum',
      'Roeding Park',
      'Tower Theatre',
      'Sequoia National Park (nearby)',
    ],
    highways: [
      'I-99 (State Route 99)',
      'CA-41 (Yosemite Freeway)',
      'CA-180 (Kings Canyon Highway)',
      'CA-168 (High Sierra Access Road)',
      'US-395 (Inyo Kern Freeway)',
    ],
    neighbors: [
      'Clovis',
      'Sanger',
      'Reedley',
      'Fowler',
      'Kerman',
      'Selma',
      'Visalia',
      'Tulare',
    ],
  },
  'los-angeles-ca': {
    county: 'Los Angeles County',
    landmarks: [
      'Griffith Observatory',
      'Hollywood Sign',
      'Santa Monica Pier',
      'Getty Center',
      'Staples Center (Crypto.com Arena)',
    ],
    highways: [
      'I-405 (San Diego Freeway)',
      'I-10 (Santa Monica Freeway)',
      'US-101 (Hollywood Freeway)',
      'I-710 (Long Beach Freeway)',
      'I-5 (Golden State Freeway)',
    ],
    neighbors: [
      'Pasadena',
      'Long Beach',
      'Glendale',
      'Burbank',
      'Santa Monica',
      'West Hollywood',
      'Beverly Hills',
      'Inglewood',
    ],
  },
  'san-diego-ca': {
    county: 'San Diego County',
    landmarks: [
      'San Diego Zoo',
      'Balboa Park',
      'Torrey Pines State Reserve',
      'USS Midway Museum',
      'Sunset Cliffs Natural Park',
    ],
    highways: [
      'I-5 (Santa Fe Freeway)',
      'I-8 (Kumeyaay Highway)',
      'I-805 (South Bay Freeway)',
      'CA-163 (Cabrillo Freeway)',
      'US-101 (Pacific Coast Highway)',
    ],
    neighbors: [
      'La Jolla',
      'Pacific Beach',
      'Ocean Beach',
      'Coronado',
      'National City',
      'Chula Vista',
      'El Cajon',
      'Santee',
    ],
  },
  'san-francisco-ca': {
    county: 'San Francisco County',
    landmarks: [
      'Golden Gate Bridge',
      'Cable Cars',
      'Alcatraz Island',
      'Painted Ladies (Victorian Houses)',
      'Transamerica Pyramid',
    ],
    highways: [
      'US-101 (Bayshore Freeway)',
      'I-80 (Eastshore Freeway)',
      'CA-1 (Pacific Coast Highway)',
      'CA-35 (Skyline Boulevard)',
      'I-280 (Junipero Serra Freeway)',
    ],
    neighbors: [
      'Oakland',
      'Berkeley',
      'Daly City',
      'South San Francisco',
      'San Mateo',
      'Hayward',
      'Vallejo',
      'Marin County',
    ],
  },
  'san-jose-ca': {
    county: 'Santa Clara County',
    landmarks: [
      'Tech Museum of Innovation',
      'San Jose Museum of Art',
      'Happy Hollow Park & Zoo',
      'Winchester Mystery House',
      'Christmas in the Park',
    ],
    highways: [
      'I-280 (Junipero Serra Freeway)',
      'US-101 (Bayshore Freeway)',
      'I-880 (Nimitz Freeway)',
      'CA-87 (Guadalupe Parkway)',
      'CA-85 (Santa Cruz Freeway)',
    ],
    neighbors: [
      'Sunnyvale',
      'Mountain View',
      'Cupertino',
      'Los Altos',
      'Milpitas',
      'Santa Clara',
      'Saratoga',
      'Campbell',
    ],
  },
  'fort-lauderdale-fl': {
    county: 'Broward County',
    landmarks: [
      'Las Olas Boulevard (Shopping/Dining)',
      'Beach at Fort Lauderdale',
      'Riverwalk',
      'Museum of Discovery & Science',
      'Bahia Mar Marina (Yachts)',
    ],
    highways: [
      'I-95 (Atlantic Coast Freeway)',
      'I-595 (Cypress Creek Freeway)',
      'Floridas Turnpike',
      'US-1 (Federal Highway)',
      'A1A (Atlantic Highway)',
    ],
    neighbors: [
      'Miami',
      'Pompano Beach',
      'Deerfield Beach',
      'Plantation',
      'Davie',
      'Sunrise',
      'Hollywood',
      'Coral Springs',
    ],
  },
  'jacksonville-fl': {
    county: 'Duval County',
    landmarks: [
      'St. Johns River',
      'Riverside/Five Points Historic District',
      'MOSH (Museum of Science & History)',
      'Cummer Museum of Art & Gardens',
      'Downtown Jacksonville Skyline',
    ],
    highways: [
      'I-95 (Atlantic Coast Freeway)',
      'I-10 (Trenton to Jacksonville Freeway)',
      'US-1 (Atlantic Highway)',
      'US-17 (North-South Highway)',
      'SR-13 (San Marco Avenue)',
    ],
    neighbors: [
      'Atlantic Beach',
      'Neptune Beach',
      'Ponte Vedra Beach',
      'Fernandina Beach',
      'St. Augustine',
      'Orange Park',
      'Green Cove Springs',
      'Palatka',
    ],
  },
  'miami-fl': {
    county: 'Miami-Dade County',
    landmarks: [
      'Art Deco Historic District',
      'Wynwood Walls (Murals)',
      'Vizcaya Museum & Gardens',
      'Pérez Art Museum Miami',
      'South Pointe Park',
    ],
    highways: [
      'I-95 (Atlantic Coast Freeway)',
      'Floridas Turnpike',
      'US-441 (Dixie Highway)',
      'I-395 (Dolphin Express)',
      'Biscayne Boulevard (US-1)',
    ],
    neighbors: [
      'Miami Beach',
      'Coral Gables',
      'Hialeah',
      'Doral',
      'Aventura',
      'Homestead',
      'Miami Springs',
      'North Miami',
    ],
  },
  'orlando-fl': {
    county: 'Orange County',
    landmarks: [
      'Walt Disney World Resort',
      'Universal Orlando Resort',
      'SeaWorld Orlando',
      'Kennedy Space Center (nearby)',
      'Icon Park',
    ],
    highways: [
      'I-4 (Dwight D. Eisenhower Freeway)',
      'Floridas Turnpike',
      'US-441 (Orange Blossom Trail)',
      'SR-408 (East-West Expressway)',
      'SR-417 (Central Florida Expressway)',
    ],
    neighbors: [
      'Kissimmee',
      'Winter Park',
      'Ocoee',
      'Winter Garden',
      'Altamonte Springs',
      'Daytona Beach',
      'Sanford',
      'Clermont',
    ],
  },
  'tampa-fl': {
    county: 'Hillsborough County',
    landmarks: [
      'Busch Gardens Tampa Bay',
      'Florida Aquarium',
      'Ybor City Historic District',
      'Hyde Park (Shopping/Dining)',
      'Lowry Park Zoo',
    ],
    highways: [
      'I-275 (Lee Roy Selmon Expressway)',
      'I-4 (Dwight D. Eisenhower Freeway)',
      'I-75 (Sunshine State Freeway)',
      'Floridas Turnpike',
      'US-41 (Tampa Bay Bypass)',
    ],
    neighbors: [
      'St. Petersburg',
      'Clearwater',
      'Pinellas Park',
      'Largo',
      'Brandon',
      'Plant City',
      'Lakeland',
      'Pasco County',
    ],
  },
};

async function writeLocationToCMS(cityData) {
  const cache = cacheData[cityData.id];
  if (!cache) {
    console.error(`No cache data for ${cityData.id}`);
    return null;
  }

  const payload = {
    city: cityData.city,
    state: cityData.state,
    stateCode: cityData.stateCode,
    slug: cityData.id,
    areaCode: cityData.areaCode,
    landmarks: cache.landmarks.map((name) => ({ name })),
    highways: cache.highways.map((name) => ({ name })),
    neighboringTowns: cache.neighbors.map((name) => ({ name })),
    title: `Title Loans in ${cityData.city}, ${cityData.state}`,
    metaTitle: `Title Loans in ${cityData.city}, ${cityData.stateCode}`,
    metaDescription: `Fast title loans in ${cityData.city}, ${cityData.state}. Get cash in 24 hours. Local area code ${cityData.areaCode}.`,
    status: 'draft',
  };

  try {
    const response = await fetch(`${API_URL}/city-pages`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error(`Failed to write ${cityData.id}: ${response.status} - ${errorData}`);
      return null;
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(`Error writing ${cityData.id}:`, error.message);
    return null;
  }
}

async function main() {
  console.log(`Writing ${cities.length} cities to Payload CMS at ${API_URL}...\n`);

  const results = {
    success: [],
    failed: [],
  };

  for (const city of cities) {
    process.stdout.write(`Writing ${city.city}, ${city.stateCode}... `);
    const result = await writeLocationToCMS(city);

    if (result && result.id) {
      console.log(`OK (ID: ${result.id})`);
      results.success.push({
        city: city.city,
        state: city.state,
        stateCode: city.stateCode,
        cmsId: result.id,
      });
    } else {
      console.log('FAILED');
      results.failed.push({
        city: city.city,
        state: city.state,
        stateCode: city.stateCode,
      });
    }

    // Rate limiting - small delay between writes
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log('\n=== SUMMARY ===');
  console.log(`Success: ${results.success.length}/${cities.length}`);
  console.log(`Failed: ${results.failed.length}/${cities.length}`);

  if (results.success.length > 0) {
    console.log('\nSuccessfully written:');
    results.success.forEach((city) => {
      console.log(`  - ${city.city}, ${city.state} (CMS ID: ${city.cmsId})`);
    });
  }

  if (results.failed.length > 0) {
    console.log('\nFailed to write:');
    results.failed.forEach((city) => {
      console.log(`  - ${city.city}, ${city.state}`);
    });
  }

  // Save results to file
  const resultsPath = path.join(__dirname, '..', 'locations-write-results.json');
  fs.writeFileSync(resultsPath, JSON.stringify(results, null, 2));
  console.log(`\nResults saved to ${resultsPath}`);

  process.exit(results.failed.length > 0 ? 1 : 0);
}

main();
