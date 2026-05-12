# Branding Accessories Store API

Same style API as your screenshot: every response returns `meta` and `data`.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Server: `http://localhost:3000`

## User CRUD

```txt
POST   /api/users
GET    /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
```

### Create / Update User body

```json
{
  "userName": "operator0143251",
  "name": "Operator User134253",
  "email": "operator1234@gmail.com",
  "phone": "03221234567",
  "password": "operator123",
  "role": "operator",
  "permissions": [
    { "module": "products", "actions": ["create", "read", "update"] },
    { "module": "orders", "actions": ["read", "update"] }
  ]
}
```

## Product CRUD

```txt
POST   /api/products
GET    /api/products
GET    /api/products/:id
PUT    /api/products/:id
DELETE /api/products/:id
```

### Product body

```json
{
  "name": "Custom Logo Keychain",
  "sku": "ACC-KEY-001",
  "category": "Keychains",
  "brand": "Kiran Branding Store",
  "price": 450,
  "stock": 100,
  "description": "Personalized logo keychain for branding.",
  "imageUrl": "https://example.com/keychain.jpg"
}
```

## Response Format

```json
{
  "meta": {
    "statusCode": 200,
    "status": "success",
    "message": "User updated successfully"
  },
  "data": {}
}
```
