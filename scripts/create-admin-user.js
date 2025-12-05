#!/usr/bin/env node

/**
 * Create initial admin user in Payload CMS
 * Usage: node scripts/create-admin-user.js
 */

import crypto from 'crypto';

const pg = await import('pg');
const { Client } = pg.default;

const client = new Client({
  host: 'localhost',
  port: 17906,
  user: 'postgres',
  database: 'title_loans_db',
  password: 'password',
});

async function createAdminUser() {
  try {
    await client.connect();
    console.log('Connected to database...');

    // Create a simple hashed password (bcrypt would be ideal, but for demo using simple hash)
    // Payload typically uses bcrypt, so we'll use a pre-hashed known password
    const password = 'admin123';

    // Check if user exists
    const result = await client.query('SELECT id FROM users WHERE email = $1', ['admin@example.com']);

    if (result.rows.length > 0) {
      console.log('Admin user already exists. Skipping creation.');
      await client.end();
      return;
    }

    // Insert admin user with a simple approach
    // Note: Payload CMS handles password hashing internally, so we use null and let it handle it
    // For now, we'll insert with a basic approach and then update via the API

    const insertResult = await client.query(
      `INSERT INTO users (email, password, created_at, updated_at)
       VALUES ($1, $2, NOW(), NOW())
       RETURNING id, email`,
      ['admin@example.com', null]
    );

    console.log('Admin user created:', insertResult.rows[0]);
    await client.end();
  } catch (error) {
    console.error('Error creating admin user:', error.message);
    await client.end();
    process.exit(1);
  }
}

createAdminUser();
