import { Knex } from 'knex';

export async function up(knex: Knex): Promise<void> {
  // Create ENUM types
  await knex.raw(`
    CREATE TYPE employment_type AS ENUM ('full_time', 'part_time', 'contract', 'internship', 'freelance');
    CREATE TYPE skill_category AS ENUM ('technical', 'soft', 'language', 'certification', 'tool');
  `);

  // Skills table
  await knex.schema.createTable('skills', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name', 100).unique().notNullable();
    table.string('slug', 100).unique().notNullable();
    table.specificType('category', 'skill_category').notNullable();
    table.text('description');
    table.string('icon_url');
    table.integer('usage_count').defaultTo(0); // How many users have this skill
    table.boolean('is_trending').defaultTo(false);
    table.timestamps(true, true);

    // Indexes
    table.index(['category']);
    table.index(['usage_count']);
    table.index(['is_trending']);
    table.index(['name']);
  });

  // User skills with endorsements
  await knex.schema.createTable('user_skills', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.uuid('skill_id').references('id').inTable('skills').onDelete('CASCADE');
    table.integer('proficiency_level').checkBetween([1, 5]); // 1-5 scale
    table.integer('years_experience');
    table.integer('endorsement_count').defaultTo(0);
    table.boolean('is_primary').defaultTo(false); // Top skills for user
    table.timestamps(true, true);

    // Unique constraint
    table.unique(['user_id', 'skill_id']);
    
    // Indexes
    table.index(['user_id']);
    table.index(['skill_id']);
    table.index(['proficiency_level']);
  });

  // Skill endorsements
  await knex.schema.createTable('skill_endorsements', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_skill_id').references('id').inTable('user_skills').onDelete('CASCADE');
    table.uuid('endorser_id').references('id').inTable('users').onDelete('CASCADE');
    table.text('comment');
    table.timestamps(true, true);

    // Unique constraint - one endorsement per user per skill
    table.unique(['user_skill_id', 'endorser_id']);
    
    // Indexes
    table.index(['user_skill_id']);
    table.index(['endorser_id']);
  });

  // Companies table
  await knex.schema.createTable('companies', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.string('name', 150).unique().notNullable();
    table.string('slug', 150).unique().notNullable();
    table.text('description');
    table.text('website_url');
    table.text('logo_url');
    table.text('banner_url');
    table.string('industry', 100);
    table.enum('company_size', [
      '1-10', '11-50', '51-200', '201-500', 
      '501-1000', '1001-5000', '5000+'
    ]);
    table.integer('founded_year');
    table.jsonb('headquarters'); // { city, state, country, address }
    table.enum('company_type', ['startup', 'corporation', 'nonprofit', 'government']);
    table.string('revenue_range', 50);
    table.integer('employee_count');
    table.decimal('growth_rate', 5, 2); // Year-over-year growth percentage
    table.decimal('rating', 3, 2); // Overall company rating
    table.jsonb('culture_metrics'); // Work-life balance, compensation, etc.
    table.specificType('tech_stack', 'text[]'); // Technologies used
    table.specificType('benefits', 'text[]'); // Company benefits
    table.jsonb('social_media'); // LinkedIn, Twitter, etc.
    table.boolean('is_verified').defaultTo(false);
    table.boolean('is_hiring').defaultTo(false);
    table.timestamps(true, true);

    // Indexes
    table.index(['industry']);
    table.index(['company_size']);
    table.index(['is_verified']);
    table.index(['is_hiring']);
    table.index(['rating']);
  });

  // Work experience
  await knex.schema.createTable('work_experience', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.uuid('company_id').references('id').inTable('companies').onDelete('SET NULL');
    table.string('title', 150).notNullable();
    table.string('company_name', 150).notNullable(); // Fallback if company not in DB
    table.string('department', 100);
    table.specificType('employment_type', 'employment_type').defaultTo('full_time');
    table.string('location', 150);
    table.date('start_date').notNullable();
    table.date('end_date');
    table.boolean('is_current').defaultTo(false);
    table.text('description');
    table.specificType('skills_used', 'uuid[]'); // Array of skill IDs
    table.specificType('achievements', 'text[]'); // Key achievements
    table.decimal('salary', 12, 2); // Optional salary info
    table.string('salary_currency', 3).defaultTo('USD');
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['company_id']);
    table.index(['is_current']);
    table.index(['start_date']);
  });

  // Education
  await knex.schema.createTable('education', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('institution', 150).notNullable();
    table.string('degree', 100);
    table.string('field_of_study', 100);
    table.date('start_date');
    table.date('end_date');
    table.boolean('is_current').defaultTo(false);
    table.string('grade', 20);
    table.text('description');
    table.specificType('activities', 'text[]'); // Clubs, activities, etc.
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['institution']);
    table.index(['degree']);
  });

  // Certifications
  await knex.schema.createTable('certifications', (table) => {
    table.uuid('id').primary().defaultTo(knex.raw('gen_random_uuid()'));
    table.uuid('user_id').references('id').inTable('users').onDelete('CASCADE');
    table.string('name', 150).notNullable();
    table.string('issuing_organization', 150).notNullable();
    table.date('issue_date');
    table.date('expiry_date');
    table.string('credential_id', 100);
    table.text('credential_url');
    table.text('description');
    table.timestamps(true, true);

    // Indexes
    table.index(['user_id']);
    table.index(['issuing_organization']);
    table.index(['expiry_date']);
  });
}

export async function down(knex: Knex): Promise<void> {
  // Drop tables in reverse order
  await knex.schema.dropTableIfExists('certifications');
  await knex.schema.dropTableIfExists('education');
  await knex.schema.dropTableIfExists('work_experience');
  await knex.schema.dropTableIfExists('companies');
  await knex.schema.dropTableIfExists('skill_endorsements');
  await knex.schema.dropTableIfExists('user_skills');
  await knex.schema.dropTableIfExists('skills');

  // Drop ENUM types
  await knex.raw(`
    DROP TYPE IF EXISTS skill_category;
    DROP TYPE IF EXISTS employment_type;
  `);
}