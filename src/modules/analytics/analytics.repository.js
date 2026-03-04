import { pool } from "../../config/postgres.js";

export const analyticsRepository = {
  async getSupplierPerformance() {
    const query = `
      SELECT 
        s.supplier_id,
        s.name as supplier_name,
        s.contact_person,
        COALESCE(SUM(oi.quantity), 0) as total_items_sold,
        COALESCE(SUM(p.stock_quantity * p.unit_price), 0) as total_inventory_value,
        COALESCE(SUM(oi.subtotal), 0) as total_revenue
      FROM suppliers s
      LEFT JOIN products p ON s.supplier_id = p.supplier_id
      LEFT JOIN order_items oi ON p.product_id = oi.product_id
      LEFT JOIN orders o ON oi.order_id = o.order_id
      GROUP BY s.supplier_id, s.name, s.contact_person
      ORDER BY total_items_sold DESC, total_revenue DESC
    `;
    
    const { rows } = await pool.query(query);
    return rows;
  },

  async getCustomerPurchaseHistory(customerId) {
    const query = `
      SELECT 
        o.order_id,
        o.order_date,
        o.total_amount,
        o.status,
        p.name as product_name,
        p.sku,
        oi.quantity,
        oi.unit_price,
        oi.subtotal
      FROM orders o
      JOIN order_items oi ON o.order_id = oi.order_id
      JOIN products p ON oi.product_id = p.product_id
      WHERE o.customer_id = $1
      ORDER BY o.order_date DESC
    `;
    
    const { rows } = await pool.query(query, [customerId]);
    
    // Group by order
    const orders = {};
    rows.forEach(row => {
      if (!orders[row.order_id]) {
        orders[row.order_id] = {
          order_id: row.order_id,
          order_date: row.order_date,
          total_amount: row.total_amount,
          status: row.status,
          products: []
        };
      }
      orders[row.order_id].products.push({
        name: row.product_name,
        sku: row.sku,
        quantity: row.quantity,
        unit_price: row.unit_price,
        subtotal: row.subtotal
      });
    });
    
    return Object.values(orders);
  },

  async getTopProductsByCategory(categoryName) {
    const query = `
      SELECT 
        p.product_id,
        p.name as product_name,
        p.sku,
        c.name as category_name,
        SUM(oi.quantity) as total_quantity_sold,
        SUM(oi.subtotal) as total_revenue,
        COUNT(DISTINCT o.order_id) as number_of_orders
      FROM products p
      JOIN categories c ON p.category_id = c.category_id
      JOIN order_items oi ON p.product_id = oi.product_id
      JOIN orders o ON oi.order_id = o.order_id
      WHERE c.name ILIKE $1
      GROUP BY p.product_id, p.name, p.sku, c.name
      ORDER BY total_revenue DESC
    `;
    
    const { rows } = await pool.query(query, [`%${categoryName}%`]);
    return rows;
  }
};
