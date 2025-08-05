import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Create ENUM types
  await knex.raw(`
    CREATE TYPE user_status AS ENUM ('active', 'inactive', 'suspended', 'deleted');
    CREATE TYPE user_type AS ENUM ('job_seeker', 'expert', 'recruiter', 'admin');
    CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');
  `);

  // Users table
  await knex.schema.createTable('users', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('email', 255).unique().notNullable();
    table.string('password_hash', 255);
    table.specificType('user_type', 'user_type').notNullable().defaultTo('job_seeker');
    table.specificType('status', 'user_status').notNullable().defaultTo('active');
    table.boolean('email_verified').defaultTo(false);
    table.timestamp('email_verified_at');
    table.string('email_verification_token', 255);
    table.timestamp('last_login_at');
    table.string('last_login_ip', 45);
    table.timestamps(true, true);

    // Indexes
    table.index(['email']);
    table.index(['status']);
    table.index(['user_type']);
    table.index(['email_verified']);
  });

  // User profiles table
  await knex.schema.createTable('user_profiles', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('first_name', 100).notNullable();
    table.string('last_name', 100).notNullable();
    table.string('headline', 220);
    table.text('summary');
    table.jsonb('location'); // { city, state, country, coordinates }
    table.text('avatar_url');
    table.text('banner_url');
    table.text('website_url');
    table.text('linkedin_url');
    table.text('github_url');
    table.text('twitter_url');
    table.text('portfolio_url');
    table.date('date_of_birth');
    table.string('phone', 20);
    table.boolean('is_expert').defaultTo(false);
    table.boolean('is_recruiter').defaultTo(false);
    table.jsonb('preferences'); // Privacy settings, notifications, etc.
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['first_name', 'last_name']);
    table.index(['is_expert']);
    table.index(['is_recruiter']);
  });

  // User sessions table for JWT token management
  await knex.schema.createTable('user_sessions', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('token_hash', 255).notNullable();
    table.string('refresh_token_hash', 255);
    table.jsonb('device_info'); // User agent, device type, etc.
    table.string('ip_address', 45);
    table.timestamp('expires_at').notNullable();
    table.timestamp('last_used_at');
    table.boolean('is_active').defaultTo(true);
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['token_hash']);
    table.index(['expires_at']);
    table.index(['is_active']);
  });

  // OAuth accounts table
  await knex.schema.createTable('oauth_accounts', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('provider', 50).notNullable(); // google, linkedin, github
    table.string('provider_account_id', 255).notNullable();
    table.string('provider_account_email', 255);
    table.jsonb('provider_data'); // Additional data from provider
    table.timestamps(true, true);

    // Unique constraint on provider + provider_account_id
    table.unique(['provider', 'provider_account_id']);
    
    // Indexes
    table.index(['user_id']);
    table.index(['provider']);
  });

  // Password reset tokens table
  await knex.schema.createTable('password_reset_tokens', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('token_hash', 255).notNullable();
    table.timestamp('expires_at').notNullable();
    table.boolean('used').defaultTo(false);
    table.timestamp('used_at');
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['token_hash']);
    table.index(['expires_at']);
  });

  // Expert profiles table
  await knex.schema.createTable('expert_profiles', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.decimal('hourly_rate', 10, 2);
    table.string('currency', 3).defaultTo('USD');
    table.specificType('specializations', 'text[]'); // Array of specialization areas
    table.integer('years_experience');
    table.decimal('rating', 3, 2); // Average rating out of 5
    table.integer('total_sessions').defaultTo(0);
    table.text('bio');
    table.text('calendly_url');
    table.boolean('is_available').defaultTo(true);
    table.jsonb('availability_schedule'); // Weekly schedule
    table.specificType('verification_status', 'verification_status').defaultTo('pending');
    table.text('verification_documents'); // JSON array of document URLs
    table.timestamp('verified_at');
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['is_available']);
    table.index(['verification_status']);
    table.index(['rating']);
  });
}

export async function down(knex: Knex): Promise<void> {
  // Drop tables in reverse order
  await knex.schema.dropTableIfExists('expert_profiles');
  await knex.schema.dropTableIfExists('password_reset_tokens');
  await knex.schema.dropTableIfExists('oauth_accounts');
  await knex.schema.dropTableIfExists('user_sessions');
  await knex.schema.dropTableIfExists('user_profiles');
  await knex.schema.dropTableIfExists('users');

  // Drop ENUM types
  await knex.raw(`
    DROP TYPE IF EXISTS verification_status;
    DROP TYPE IF EXISTS user_type;
    DROP TYPE IF EXISTS user_status;
  `);
}