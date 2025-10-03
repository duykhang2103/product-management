# NestJS Product Management API

A RESTful API built with NestJS that demonstrates advanced data structures and file management capabilities. This application features a custom-built HashMap implementation for efficient data management and a sophisticated file tree structure for handling product attachments.

## ✅ Implementation Checklist

### Core Requirements - ✅ COMPLETED

- ✅ **RESTful API Design** - Complete CRUD operations for products
- ✅ **Custom HashMap Data Structure** - Built from scratch without external libraries
- ✅ **Product Schema** - Comprehensive product entity with all necessary fields
- ✅ **File Upload API** - Upload attachments to local file system
- ✅ **Tree Structure JSON** - Hierarchical representation of folders and files
- ✅ **Nested Folders Support** - Up to 10 levels of nesting supported
- ✅ **File Extensions Support** - Automatic detection and handling
- ✅ **Database Integration** - MySQL with TypeORM
- ✅ **Docker Setup** - Complete containerization with docker-compose

### Additional Features - ✅ COMPLETED

- ✅ **NestJS Framework** - Modern Node.js framework implementation
- ✅ **Swagger API Documentation** - Complete API documentation with examples
- ✅ **Design Patterns** - Repository pattern, Dependency injection, Service layer
- ✅ **Unit Testing** - Comprehensive tests for HashMap, file tree, and entities
- ✅ **Environment Configuration** - `.env.example` with all required variables
- ✅ **Error Handling** - Proper exception handling and validation
- ✅ **TypeScript** - Full type safety throughout the application

### Advanced Implementations

- ✅ **Custom Data Structures** - HashMap with collision handling and order preservation
- ✅ **File Tree Algorithm** - Efficient tree building with average O(1) lookups
- ✅ **Attachment Management** - Files and folders with metadata tracking
- ✅ **Performance Optimizations** - Database indexing and efficient algorithms

## 🚀 Features

### Core API Features

- **Complete CRUD Operations** for products
- **Custom HashMap Implementation** - Built from scratch without external libraries
- **File Upload System** with tree structure representation
- **Nested Folder Support** - Up to 10 levels of folder nesting
- **File Extension Support** - Automatic detection and categorization
- **MySQL Database Integration** with TypeORM
- **Docker Support** for easy deployment
- **Comprehensive Unit Testing** - Tests for HashMap and file tree

### Product Schema

The application manages products with the following structure:

- **ID**: UUID primary key
- **Name**: Product name (varchar, max 500 characters)
- **Description**: Detailed product description (text, nullable)
- **Price**: Product price (decimal with precision 10, scale 2)
- **Stock**: Available quantity (integer, default 0)
- **Created At**: Timestamp of creation
- **Updated At**: Timestamp of last update

### Attachment Schema

Product attachments are managed with the following structure:

- **ID**: UUID primary key
- **Name**: File or folder name (varchar, max 255 characters)
- **Path**: Relative path under uploads root (varchar, max 1024 characters)
- **Extension**: File extension (varchar, max 32 characters, nullable for folders)
- **Size**: File size in bytes (bigint, nullable for folders)
- **Type**: FILE or FOLDER enum value
- **Nested Level**: Depth in the folder hierarchy (integer, max 10 levels)
- **Product ID**: Reference to the parent product (UUID foreign key)
- **Created At**: Timestamp of creation
- **Updated At**: Timestamp of last update

### Custom Data Structures

#### HashMap Implementation

- **Custom-built from scratch** - No external libraries used
- **Collision handling** with chaining
- **Insertion order preservation** for consistent file tree traversal
- **O(1) average time complexity** for basic operations

#### File Tree Structure

- **Hierarchical representation** of uploaded files
- **JSON tree format** for easy frontend consumption
- **Maximum 10 nesting levels** supported for performance
- **File metadata** including size, extension, creation date

## 📋 Prerequisites

- Node.js (v18 or higher)
- MySQL
- Docker and Docker Compose
- Git

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/duykhang2103/product-management
cd product-management
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Copy the example environment file and configure your settings:

```bash
# Copy the example environment file
cp .env.example .env
```

Edit the `.env` file with your configuration

### 4. Prepare MySQL database

You need to create tables manually:

```sql
-- Create PRODUCT table
CREATE TABLE PRODUCT (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(500) NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  stock INT DEFAULT 0,
  description TEXT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create ATTACHMENT table
CREATE TABLE ATTACHMENT (
  id VARCHAR(36) PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  path VARCHAR(1024) NOT NULL,
  extension VARCHAR(32) NULL,
  size BIGINT NULL,
  type ENUM('FILE', 'FOLDER') DEFAULT 'FILE',
  nestedLevel INT DEFAULT 0,
  productId VARCHAR(36) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (productId) REFERENCES PRODUCT(id) ON DELETE CASCADE,
  INDEX idx_product_path (productId, path),
  INDEX idx_nested_level (nestedLevel)
);
```

### 5. Start with Docker (Recommended)

```bash
# Update DATABASE_HOST=mysql in .env for Docker
# Build and start all services including MySQL
docker-compose up --build

# Run in background
docker-compose up -d --build
```

### 6. Alternative: Local Development Setup

If you prefer to run without Docker:

```bash
# Start MySQL separately (or use existing instance)
# Update DATABASE_HOST=localhost in .env

# Start the application
npm run start:dev
```

## 🧪 Testing

The project includes comprehensive unit tests for all critical data structures and business logic.

### Test Coverage

- **HashMap Data Structure**: Complete test coverage for all operations
  - Basic operations (get, set, delete, has)
  - Collision handling and chaining
  - Insertion order preservation
  - Edge cases and stress testing
- **File Tree Builder**: Validation of tree construction logic
  - Simple and complex tree structures
  - Nested folder hierarchies
  - Edge cases (empty trees, single files)
  - Parent-child relationship validation
  - Data integrity preservation

### Running Tests

```bash
# Run all unit tests
npm run test
```

## 📚 API Documentation

### Swagger UI Documentation

The application includes **comprehensive Swagger/OpenAPI documentation** that provides:

- **Interactive API Explorer** - Test all endpoints directly from the browser
- **Request/Response Schemas** - Complete data models with examples
- **Authentication Details** - If applicable
- **Error Response Examples** - All possible error scenarios

**Access Swagger UI:**

- **Local Development**: [http://localhost:8080/api-docs](http://localhost:8080/api-docs)
- **Docker**: [http://localhost:8080/api-docs](http://localhost:8080/api-docs)

### API Endpoints Overview

| Method   | Endpoint                   | Description                               | Swagger Tag |
| -------- | -------------------------- | ----------------------------------------- | ----------- |
| `GET`    | `/product`                 | List all products with optional filtering | Products    |
| `POST`   | `/product`                 | Create a new product                      | Products    |
| `GET`    | `/product/{id}`            | Get product by ID                         | Products    |
| `PUT`    | `/product/{id}`            | Update existing product                   | Products    |
| `DELETE` | `/product/{id}`            | Delete product                            | Products    |
| `POST`   | `/product/{id}/attachment` | Upload file attachment                    | Attachments |
| `GET`    | `/product/{id}/attachment` | Get file tree structure                   | Attachments |
| `DELETE` | `/product/{id}/attachment` | Delete attachment                         | Attachments |

### Base URL

- **Local Development**: `http://localhost:8080`
- **Docker**: `http://localhost:8080`

### Product APIs

#### Create Product

```http
POST /product
Content-Type: application/json

{
  "name": "Gaming Laptop",
  "description": "High-performance gaming laptop with RTX graphics",
  "price": 1299.99,
  "stock": 15
}
```

**Swagger Documentation:** Available at `/api-docs` with interactive form

#### Get All Products (with optional filtering)

```http
GET /product?name=gaming&price=1299.99&stock=10
```

#### Get Product by ID

```http
GET /product/{productId}
```

#### Update Product

```http
PUT /product/{productId}
Content-Type: application/json

{
  "name": "Updated Gaming Laptop",
  "price": 1199.99,
  "stock": 20
}
```

#### Delete Product

```http
DELETE /product/{productId}
```

### File Upload APIs

#### Upload Product Attachments

```http
POST /product/{productId}/attachment
Content-Type: multipart/form-data

file: [selected file]
path: "images/screenshots/"  // Optional folder path
```

**Swagger Features:**

- File upload interface with drag-and-drop
- Path parameter validation
- File size and type restrictions documented

#### Get File Tree Structure

```http
GET /product/{productId}/attachment
```

**Response Example:**

```json
{
  "status": "success",
  "message": "Success",
  "data": {
    "id": "product-123",
    "name": "product-123",
    "type": "FOLDER",
    "path": "",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "children": [
      {
        "id": "folder-1",
        "name": "images",
        "type": "FOLDER",
        "path": "images",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "children": [
          {
            "id": "file-1",
            "name": "product-image.jpg",
            "type": "FILE",
            "path": "images/product-image.jpg",
            "extension": "jpg",
            "size": 245760,
            "createdAt": "2024-01-15T10:30:00.000Z"
          }
        ]
      }
    ]
  }
}
```

#### Delete Attachment

```http
DELETE /product/{productId}/attachment
```

### Custom HashMap Details

- **Location**: [`src/utils/hashmap.ts`](src/utils/hashmap.ts)
- **Test Coverage**: [`src/utils/hashmap.spec.ts`](src/utils/hashmap.spec.ts)
- **Features**:
  - Custom hash function for string keys
  - Collision resolution using chaining
  - Insertion order preservation for consistent iteration
  - O(1) average time complexity for get/set/delete operations
  - Memory-efficient linked list implementation

### File Tree Algorithm

- **Location**: [`src/utils/file-tree.ts`](src/utils/file-tree.ts)
- **Test Coverage**: [`src/utils/file-tree.spec.ts`](src/utils/file-tree.spec.ts)
- **Algorithm**:
  - Uses custom HashMap for O(1) parent-child relationships
  - Builds tree structure bottom-up from file paths
  - Maintains insertion order for consistent JSON output
  - Supports up to 10 nested folder levels
  - Handles both files and folders with metadata

### Key Implementation Highlights

1. **File Upload Process**:
   - Files are stored physically in `public/uploads/{productId}/` directory
   - Database tracks file metadata and hierarchy
   - Automatic folder structure creation in database
   - Random suffix added to prevent filename conflicts

2. **Tree Construction**:
   - Path normalization for cross-platform compatibility
   - Sorted by nested level for proper hierarchy building
   - Parent-child relationships managed via HashMap
   - JSON serialization with proper nesting

3. **Nested Level Limit**:
   - Maximum 10 levels of folder nesting enforced
   - Prevents performance issues with deep hierarchies
   - Configurable via `maxNestedLevels` constant

4. **Unit Testing Strategy**:
   - Isolated testing of data structures
   - Comprehensive edge case coverage
   - Performance and stress testing
   - Business logic validation

## 📁 Project Structure

```
src/
├── modules/
│   └── product/
│       ├── entities/
│       │   ├── product.entity.ts
│       │   ├── attachment.entity.ts
│       ├── dto/
│       ├── controllers/
│       ├── services/
│       └── repositories/
├── utils/
│   ├── hashmap.ts
│   ├── hashmap.spec.ts
│   ├── file-tree.ts
│   ├── file-tree.spec.ts
│   └── common.ts
├── config/
├── main.ts
├── .env.example              # Environment configuration template
└── README.md
```

### File Upload Limits

- **Max file size**: 10MB per file
- **Max nested levels**: 10 levels
- **Supported formats**: All file types
- **Upload directory**: `public/uploads/{productId}/`

## 📊 Performance Considerations

- **HashMap Operations**: O(1) average time complexity
- **File Tree Building**: O(n log n) where n is number of files
- **Database Indexing**: Optimized for product-path queries
- **Memory Usage**: Efficient linked list implementation
- **Concurrent Uploads**: Thread-safe operations
- **Test Performance**: Fast unit tests with isolated components

## 📈 Future Enhancements

- [ ] File versioning system
- [ ] Bulk file operations
- [ ] Advanced search capabilities
- [ ] File compression and optimization
- [ ] CDN integration for file delivery
- [ ] Real-time file synchronization
- [ ] Advanced permission system
- [ ] Integration tests for API endpoints
- [ ] Performance benchmarking tests
- [ ] Automated test coverage reporting
