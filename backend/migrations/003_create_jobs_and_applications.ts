import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Create ENUM types
  await knex.raw(`
    CREATE TYPE remote_type AS ENUM ('on_site', 'remote', 'hybrid');
    CREATE TYPE experience_level AS ENUM ('entry', 'mid', 'senior', 'lead', 'executive');
    CREATE TYPE job_status AS ENUM ('draft', 'active', 'paused', 'closed', 'expired');
    CREATE TYPE application_status AS ENUM ('pending', 'reviewing', 'shortlisted', 'interviewing', 'rejected', 'accepted');
  `);

  // Job postings table
  await knex.schema.createTable('jobs', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('company_id').references('id').inTable('companies').onDelete('CASCADE');
    table.uuid('posted_by').references('id').inTable('users').onDelete('SET NULL');
    table.string('title', 150).notNullable();
    table.text('description').notNullable();
    table.text('requirements');
    table.text('responsibilities');
    table.specificType('benefits', 'text[]');
    table.specificType('employment_type', 'employment_type').notNullable();
    table.specificType('remote_type', 'remote_type').notNullable();
    table.specificType('experience_level', 'experience_level').notNullable();
    table.jsonb('location'); // { city, state, country, coordinates, timezone }
    table.integer('salary_min');
    table.integer('salary_max');
    table.string('salary_currency', 3).defaultTo('USD');
    table.enum('salary_period', ['hourly', 'monthly', 'yearly']).defaultTo('yearly');
    table.specificType('required_skills', 'uuid[]'); // Array of skill IDs
    table.specificType('preferred_skills', 'uuid[]'); // Array of skill IDs
    table.date('application_deadline');
    table.specificType('status', 'job_status').defaultTo('active');
    table.integer('views_count').defaultTo(0);
    table.integer('applications_count').defaultTo(0);
    table.integer('positions_available').defaultTo(1);
    table.boolean('is_featured').defaultTo(false);
    table.boolean('is_urgent').defaultTo(false);
    table.jsonb('screening_questions'); // Array of questions for applicants
    table.timestamps(true, true);

    // Indexes
    table.index(['company_id']);
    table.index(['posted_by']);
    table.index(['status']);
    table.index(['employment_type']);
    table.index(['remote_type']);
    table.index(['experience_level']);
    table.index(['is_featured']);
    table.index(['created_at']);
    table.index(['application_deadline']);
  });

  // Job applications table
  await knex.schema.createTable('job_applications', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('job_id').references('id').inTable('jobs').onDelete('CASCADE');
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.text('resume_url');
    table.text('cover_letter');
    table.jsonb('screening_answers'); // Answers to screening questions
    table.specificType('status', 'application_status').defaultTo('pending');
    table.timestamp('applied_at').defaultTo(knex.fn.now());
    table.timestamp('reviewed_at');
    table.uuid('reviewed_by').references('id').inTable('users').onDelete('SET NULL');
    table.text('feedback');
    table.text('rejection_reason');
    table.decimal('match_score', 5, 2); // AI-calculated match score
    table.jsonb('ai_analysis'); // AI analysis of application
    table.timestamps(true, true);

    // Unique constraint - one application per user per job
    table.unique(['job_id', 'user_id']);
    
    // Indexes
    table.index(['job_id']);
    table.index(['user_id']);
    table.index(['status']);
    table.index(['applied_at']);
    table.index(['match_score']);
  });

  // Saved jobs table (user bookmarks)
  await knex.schema.createTable('saved_jobs', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.uuid('job_id').references('id').inTable('jobs').onDelete('CASCADE');
    table.string('folder', 100).defaultTo('default'); // For organizing saved jobs
    table.text('notes'); // Personal notes about the job
    table.timestamps(true, true);

    // Unique constraint
    table.unique(['user_id', 'job_id']);
    
    // Indexes
    table.index(['user_id']);
    table.index(['job_id']);
    table.index(['folder']);
  });

  // Job alerts table
  await knex.schema.createTable('job_alerts', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('name', 100).notNullable(); // User-defined alert name
    table.jsonb('criteria'); // Search criteria for matching jobs
    table.string('frequency', 20).defaultTo('daily'); // daily, weekly, instant
    table.boolean('is_active').defaultTo(true);
    table.timestamp('last_sent_at');
    table.integer('jobs_sent_count').defaultTo(0);
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['is_active']);
    table.index(['frequency']);
  });

  // Job views table (analytics)
  await knex.schema.createTable('job_views', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('job_id').references('id').inTable('jobs').onDelete('CASCADE');
    table.uuid('user_id').references('id').inTable('users').onDelete('SET NULL'); // Can be null for anonymous views
    table.string('ip_address', 45);
    table.text('user_agent');
    table.string('referrer');
    table.timestamp('viewed_at').defaultTo(knex.fn.now());

    // Indexes
    table.index(['job_id']);
    table.index(['user_id']);
    table.index(['viewed_at']);
  });

  // Job recommendations table (AI-generated)
  await knex.schema.createTable('job_recommendations', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.uuid('job_id').references('id').inTable('jobs').onDelete('CASCADE');
    table.decimal('score', 5, 2).notNullable(); // Recommendation confidence score
    table.jsonb('reasons'); // Array of reasons for recommendation
    table.boolean('is_viewed').defaultTo(false);
    table.boolean('is_clicked').defaultTo(false);
    table.boolean('is_applied').defaultTo(false);
    table.timestamps(true, true);

    // Unique constraint
    table.unique(['user_id', 'job_id']);
    
    // Indexes
    table.index(['user_id']);
    table.index(['job_id']);
    table.index(['score']);
    table.index(['is_viewed']);
  });
}

export async function down(knex: Knex): Promise<void> {
  // Drop tables in reverse order
  await knex.schema.dropTableIfExists('job_recommendations');
  await knex.schema.dropTableIfExists('job_views');
  await knex.schema.dropTableIfExists('job_alerts');
  await knex.schema.dropTableIfExists('saved_jobs');
  await knex.schema.dropTableIfExists('job_applications');
  await knex.schema.dropTableIfExists('jobs');

  // Drop ENUM types
  await knex.raw(`
    DROP TYPE IF EXISTS application_status;
    DROP TYPE IF EXISTS job_status;
    DROP TYPE IF EXISTS experience_level;
    DROP TYPE IF EXISTS remote_type;
  `);
}