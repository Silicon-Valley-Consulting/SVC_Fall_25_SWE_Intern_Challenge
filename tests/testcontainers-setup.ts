import { PostgreSqlContainer } from '@testcontainers/postgresql';
import { Pool } from 'pg';
import { readFileSync } from 'fs';
import { join } from 'path';

let container: PostgreSqlContainer;
let pool: Pool;

export async function startTestDatabase(): Promise<string> {
  console.log('🐳 Starting PostgreSQL test container...');
  
  try {
    container = await new PostgreSqlContainer('postgres:15')
      .withDatabase('fairdatause_test')
      .withUsername('postgres')
      .withPassword('postgres')
      .withExposedPorts(5432)
      .start();

    const connectionString = container.getConnectionUri();
    console.log('✅ PostgreSQL test container started:', connectionString);

    // Create pool for schema setup
    pool = new Pool({
      connectionString,
      ssl: false,
    });

    // Setup database schema
    await setupDatabaseSchema();

    return connectionString;
  } catch (error) {
    console.warn('⚠️  Docker not available, skipping database tests');
    console.warn('💡 Install Docker to run database-dependent tests');
    throw new Error('Docker not available for Testcontainers');
  }
}

export async function stopTestDatabase(): Promise<void> {
  if (pool) {
    await pool.end();
  }
  if (container) {
    await container.stop();
    console.log('🛑 PostgreSQL test container stopped');
  }
}

async function setupDatabaseSchema(): Promise<void> {
  console.log('🗄️ Setting up database schema...');
  
  try {
    // Read the schema file
    const schemaPath = join(__dirname, 'database-setup.sql');
    const schema = readFileSync(schemaPath, 'utf8');
    
    // Execute schema
    await pool.query(schema);
    console.log('✅ Database schema setup complete');
  } catch (error) {
    console.error('❌ Failed to setup database schema:', error);
    throw error;
  }
}

export function getTestDatabaseUrl(): string {
  if (!container) {
    throw new Error('Test database not started. Call startTestDatabase() first.');
  }
  return container.getConnectionUri();
}

export function getTestPool(): Pool {
  if (!pool) {
    throw new Error('Test database not started. Call startTestDatabase() first.');
  }
  return pool;
}
