import { pool } from "../../config/postgres.js";

export const customerRepository = {
  async findAll() {
    const { rows } = await pool.query("SELECT * FROM customers ORDER BY created_at DESC");
    return rows;
  },

  async findById(id) {
    const { rows } = await pool.query("SELECT * FROM customers WHERE customer_id = $1", [id]);
    return rows[0];
  },

  async findByEmail(email) {
    const { rows } = await pool.query("SELECT * FROM customers WHERE email = $1", [email]);
    return rows[0];
  },

  async create(data) {
    const { name, email, address } = data;
    const { rows } = await pool.query(
      "INSERT INTO customers (name, email, address) VALUES ($1, $2, $3) RETURNING *",
      [name, email, address]
    );
    return rows[0];
  },

  async update(id, data) {
    const { name, email, address } = data;
    const { rows } = await pool.query(
      "UPDATE customers SET name = $1, email = $2, address = $3 WHERE customer_id = $4 RETURNING *",
      [name, email, address, id]
    );
    return rows[0];
  },

  async delete(id) {
    const { rows } = await pool.query("DELETE FROM customers WHERE customer_id = $4 RETURNING *", [id]);
    return rows[0];
  }
};
