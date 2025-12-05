#!/usr/bin/env node

/**
 * Write city locations directly to Payload CMS database
 * This script bypasses the API by writing directly to PostgreSQL
 */

import pg from 'pg';
import { v4 as uuidv4 } from 'uuid';

const { Pool } = pg;

const pool = new Pool({
  user: 'postgres',
  password: 'password',
  host: 'localhost',
  port: 17906,
  database: 'title_loans_db',
});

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

// Cache data from global database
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

async function writeLocationToDb(cityData) {
  const cache = cacheData[cityData.id];
  if (!cache) {
    console.error(`No cache data for ${cityData.id}`);
    return null;
  }

  try {
    // Begin transaction
    await pool.query('BEGIN');

    // Insert or update main city_pages record
    const mainQuery = `
      INSERT INTO city_pages (
        city, state, state_code, slug, area_code,
        title, meta_title, meta_description, body, status, created_at, updated_at
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW()
      )
      ON CONFLICT (slug) DO UPDATE SET
        title = EXCLUDED.title,
        meta_title = EXCLUDED.meta_title,
        meta_description = EXCLUDED.meta_description,
        updated_at = NOW()
      RETURNING id;
    `;

    const mainValues = [
      cityData.city,
      cityData.state,
      cityData.stateCode,
      cityData.id,
      cityData.areaCode,
      `Title Loans in ${cityData.city}, ${cityData.state}`,
      `Title Loans in ${cityData.city}, ${cityData.stateCode}`,
      `Fast title loans in ${cityData.city}, ${cityData.state}. Get cash in 24 hours. Local area code ${cityData.areaCode}.`,
      { root: { type: 'root', children: [] } }, // Empty body
      'draft', // status
    ];

    const mainResult = await pool.query(mainQuery, mainValues);
    const parentId = mainResult.rows[0].id;

    // Delete existing landmarks, highways, and neighboring towns
    await pool.query('DELETE FROM city_pages_landmarks WHERE _parent_id = $1', [parentId]);
    await pool.query('DELETE FROM city_pages_highways WHERE _parent_id = $1', [parentId]);
    await pool.query('DELETE FROM city_pages_neighboring_towns WHERE _parent_id = $1', [
      parentId,
    ]);

    // Insert landmarks
    for (let i = 0; i < cache.landmarks.length; i++) {
      await pool.query(
        'INSERT INTO city_pages_landmarks (_order, _parent_id, id, name) VALUES ($1, $2, $3, $4)',
        [i, parentId, uuidv4(), cache.landmarks[i]]
      );
    }

    // Insert highways
    for (let i = 0; i < cache.highways.length; i++) {
      await pool.query(
        'INSERT INTO city_pages_highways (_order, _parent_id, id, name) VALUES ($1, $2, $3, $4)',
        [i, parentId, uuidv4(), cache.highways[i]]
      );
    }

    // Insert neighboring towns
    for (let i = 0; i < cache.neighbors.length; i++) {
      await pool.query(
        'INSERT INTO city_pages_neighboring_towns (_order, _parent_id, id, name) VALUES ($1, $2, $3, $4)',
        [i, parentId, uuidv4(), cache.neighbors[i]]
      );
    }

    // Commit transaction
    await pool.query('COMMIT');

    return { id: parentId, slug: cityData.id };
  } catch (error) {
    await pool.query('ROLLBACK');
    console.error(`Error writing ${cityData.id}:`, error.message);
    return null;
  }
}

async function main() {
  console.log(`Writing ${cities.length} cities to CMS database...\n`);

  const results = {
    success: [],
    failed: [],
  };

  for (const city of cities) {
    process.stdout.write(`Writing ${city.city}, ${city.stateCode}... `);
    const result = await writeLocationToDb(city);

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

  await pool.end();
  process.exit(results.failed.length > 0 ? 1 : 0);
}

main();
