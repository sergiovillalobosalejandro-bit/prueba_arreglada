import fs from "fs";
import csv from "csv-parser";
import { pool } from "../config/postgres.js";
import { auditLogService } from "../shared/services/auditLog.service.js";

async function seedFromCSV() {
  try {
    console.log("Starting CSV migration...");
    
    const results = [];
    const customers = new Map();
    const suppliers = new Map();
    const categories = new Map();
    const products = new Map();
    
    // Read CSV file
    const csvPath = "./docs/sample-data.csv";
    
    await new Promise((resolve, reject) => {
      fs.createReadStream(csvPath)
        .pipe(csv())
        .on("data", (data) => results.push(data))
        .on("end", resolve)
        .on("error", reject);
    });
    
    console.log(`Processing ${results.length} records...`);
    
    // Process data to avoid duplicates
    for (const row of results) {
      // Process customers
      const customerKey = `${row["Nombre Cliente"]}_${row["Email Cliente"]}`;
      if (!customers.has(customerKey)) {
        customers.set(customerKey, {
          name: row["Nombre Cliente"],
          email: row["Email Cliente"],
          address: row["Dirección"]
        });
      }
      
      // Process suppliers
      const supplierKey = row["Nombre Proveedor"];
      if (!suppliers.has(supplierKey)) {
        suppliers.set(supplierKey, {
          name: supplierKey,
          contact_person: row["Contacto Proveedor"]
        });
      }
      
      // Process categories
      const categoryKey = row["Categoría Producto"];
      if (!categories.has(categoryKey)) {
        categories.set(categoryKey, {
          name: categoryKey
        });
      }
      
      // Process products
      const productKey = row["SKU"];
      if (!products.has(productKey)) {
        products.set(productKey, {
          sku: productKey,
          name: row["Nombre Producto"],
          category_name: row["Categoría Producto"],
          supplier_name: row["Nombre Proveedor"],
          unit_price: parseFloat(row["Precio Unitario"])
        });
      }
    }
    
    // Insert data into PostgreSQL
    console.log("Inserting customers...");
    for (const [key, customer] of customers) {
      await pool.query(
        "INSERT INTO customers (name, email, address) VALUES ($1, $2, $3) ON CONFLICT (email) DO NOTHING",
        [customer.name, customer.email, customer.address]
      );
    }
    
    console.log("Inserting suppliers...");
    for (const [key, supplier] of suppliers) {
      await pool.query(
        "INSERT INTO suppliers (name, contact_person) VALUES ($1, $2) ON CONFLICT DO NOTHING",
        [supplier.name, supplier.contact_person]
      );
    }
    
    console.log("Inserting categories...");
    for (const [key, category] of categories) {
      await pool.query(
        "INSERT INTO categories (name) VALUES ($1) ON CONFLICT (name) DO NOTHING",
        [category.name]
      );
    }
    
    console.log("Data migration completed successfully! ??");
    process.exit(0);
    
  } catch (error) {
    console.error("Migration failed:", error);
    process.exit(1);
  }
}

seedFromCSV();
