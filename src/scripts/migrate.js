import fs from "fs";
import path from "path";
import { pool } from "../config/postgres.js";
import { connectMongo } from "../config/mongo.js";

async function runMigration() {
  try {
    console.log("Starting database migration...");
    
    // Connect to MongoDB
    await connectMongo();
    
    // Read and execute SQL schema
    const schemaPath = path.join(process.cwd(), "src", "database", "schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf8");
    
    console.log("Creating PostgreSQL tables...");
    await pool.query(schema);
    console.log("PostgreSQL schema created successfully ?");
    
    console.log("Migration completed successfully! ??");
    process.exit(0);
    
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

runMigration();
