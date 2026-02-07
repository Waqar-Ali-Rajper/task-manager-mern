const { Sequelize } = require('sequelize');

// Get DATABASE_URL from environment
const DATABASE_URL = process.env.DATABASE_URL;

// Check if DATABASE_URL exists
if (!DATABASE_URL) {
  console.error('❌ ERROR: DATABASE_URL is not defined in .env file');
  console.error('Please check your .env file');
  process.exit(1);
}

console.log('DATABASE_URL loaded from .env ✅');

// Create Sequelize instance
const sequelize = new Sequelize(DATABASE_URL, {
  dialect: 'postgres',
  protocol: 'postgres',
  logging: false,
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  }
});

// Test connection function
const connectDB = async () => {
  try {
    console.log('🔄 Connecting to PostgreSQL...');
    
    await sequelize.authenticate();
    
    console.log('✅ PostgreSQL Connected Successfully!');
    console.log('✅ Database: Supabase');
    
    // Sync models
    await sequelize.sync({ alter: false });
    console.log('✅ Database tables synced!');
    
  } catch (error) {
    console.error('❌ PostgreSQL Connection Error:');
    console.error('Error message:', error.message);
    console.error('Full error:', error);
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };