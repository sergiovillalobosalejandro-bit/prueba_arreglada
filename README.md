# MegaStore Global API

## Overview

MegaStore Global is a modern retail management system that demonstrates a dual database architecture using PostgreSQL for transactional data and MongoDB for audit logging. This system addresses the challenge of migrating from a legacy Excel-based system to a scalable, persistent architecture.

## Architecture Decisions

### PostgreSQL (Relational Database)
- **Purpose**: Transactional data requiring ACID compliance
- **Entities**: Customers, Products, Orders, Suppliers, Categories
- **Normalization**: 3rd Normal Form (3FN) applied
- **Benefits**: Data integrity, complex queries, relationships

### MongoDB (NoSQL Database)
- **Purpose**: Audit logs and historical tracking
- **Schema**: Flexible document structure for audit trails
- **Benefits**: Fast writes, schema flexibility, historical analysis

### Why This Architecture?

1. **PostgreSQL for Core Data**: 
   - Strong consistency required for inventory, orders, financial data
   - Complex relationships between entities
   - ACID compliance prevents data corruption

2. **MongoDB for Audit Logs**:
   - High-volume write operations
   - Flexible schema for different entity types
   - Fast time-series queries for audit trails

## Data Model

### PostgreSQL Schema (3FN)

```
customers (customer_id PK, name, email, address)
suppliers (supplier_id PK, name, contact_person, email, phone)
categories (category_id PK, name, description)
products (product_id PK, sku, name, category_id FK, supplier_id FK, unit_price, stock_quantity)
orders (order_id PK, customer_id FK, order_date, total_amount, status)
order_items (order_item_id PK, order_id FK, product_id FK, quantity, unit_price, subtotal)
```

### MongoDB Schema

```
audit_logs {
  action: CREATE|UPDATE|DELETE,
  entity: CUSTOMER|PRODUCT|ORDER|SUPPLIER,
  entityId: String/Number,
  data: Object,
  timestamp: Date,
  userId: String (optional)
}
```

## Installation & Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 14+
- MongoDB 5.0+

### 1. Clone Repository
```bash
git clone <repository-url>
cd prueba-arreglada
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Configuration
Create `.env` file:
```env
PORT=8000
NODE_ENV=development

# PostgreSQL Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=password
DB_NAME=db_megastore_exam

# MongoDB Configuration
MONGO_URI=mongodb://localhost:27017/megastore_audit_logs

# JWT Secret (for future authentication)
JWT_SECRET=your-secret-key-here
```

### 4. Database Setup
```bash
# Run database migration
npm run migrate

# Import sample data from CSV
npm run seed
```

### 5. Start Server
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## API Endpoints

### Customers
- `GET /api/customers` - List all customers
- `GET /api/customers/:id` - Get customer by ID
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer (with audit log)

### Products
- `GET /api/products` - List all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product (with audit log)

### Orders
- `GET /api/orders` - List all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order
- `PUT /api/orders/:id` - Update order status

### Suppliers
- `GET /api/suppliers` - List all suppliers
- `GET /api/suppliers/:id` - Get supplier by ID
- `POST /api/suppliers` - Create new supplier
- `PUT /api/suppliers/:id` - Update supplier

### Analytics (Business Intelligence)
- `GET /api/analytics/suppliers/performance` - Supplier performance analysis
- `GET /api/analytics/customers/:id/history` - Customer purchase history
- `GET /api/analytics/products/top-selling/:category` - Top products by category

## Migration from CSV

The system includes a migration script to import data from the legacy Excel/CSV format:

```bash
npm run seed
```

**Features:**
- **Idempotent Processing**: Prevents duplicate records
- **Data Deduplication**: Identifies and merges duplicate entities
- **Relationship Mapping**: Automatically creates foreign key relationships
- **Error Handling**: Validates data integrity during import

## Business Intelligence Queries

### 1. Supplier Performance
```bash
GET /api/analytics/suppliers/performance
```
Returns:
- Total quantity sold per supplier
- Total inventory value per supplier
- Supplier ranking by performance

### 2. Customer Purchase History
```bash
GET /api/analytics/customers/:id/history
```
Returns:
- Complete purchase history for specific customer
- Product details and dates
- Total spent per transaction

### 3. Top Products by Category
```bash
GET /api/analytics/products/top-selling/:category
```
Returns:
- Products ranked by revenue within category
- Quantity sold and revenue generated
- Performance metrics

## Audit Logging

All delete operations on main entities are automatically logged to MongoDB for audit purposes:

```javascript
// Example audit log entry
{
  "action": "DELETE",
  "entity": "CUSTOMER", 
  "entityId": 123,
  "data": {
    "customer_id": 123,
    "name": "Juan Pérez",
    "email": "juan.perez@email.com"
  },
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Testing

The system includes comprehensive test coverage:

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- --grep "Customers"
```

## Performance Considerations

### Database Indexing
- Primary keys and foreign keys indexed
- Email uniqueness constraints
- Search-optimized indexes for frequent queries

### Connection Pooling
- PostgreSQL connection pooling configured
- MongoDB connection management optimized

### Caching Strategy
- Application-level caching for frequently accessed data
- Database query result caching

## Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Input Validation**: Joi/Zod schema validation
- **SQL Injection Prevention**: Parameterized queries
- **Error Handling**: Sanitized error responses

## Monitoring & Logging

- **Morgan**: HTTP request logging
- **Winston**: Structured application logging
- **MongoDB**: Audit trail logging
- **Health Checks**: Service availability endpoints

## Deployment

### Docker Support
```bash
# Build image
docker build -t megastore-api .

# Run container
docker run -p 8000:8000 megastore-api
```

### Environment Variables
Production requires all environment variables to be properly configured with secure values.

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes with descriptive messages
4. Push to branch
5. Create Pull Request

## License

MIT License - LogiTech Solutions Team

---

**Note**: This project was developed as a technical assessment for LogiTech Solutions, demonstrating modern backend architecture patterns and dual database integration.
