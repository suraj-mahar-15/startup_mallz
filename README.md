# 🛍 Startup Mallz

A startup product marketplace with affiliate links. Admin-only product management, public browsing.

## Quick Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env` and fill in your values:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/startup-mallz
SESSION_SECRET=change-this-to-a-random-string
ADMIN_USERNAME=admin
ADMIN_PASSWORD=yourSecurePassword123
```

### 3. Start MongoDB
Make sure MongoDB is running locally:
```bash
mongod
```
Or use MongoDB Atlas — replace `MONGODB_URI` with your Atlas connection string.

### 4. (Optional) Seed sample data
```bash
npm run seed
```

### 5. Start the server
```bash
npm start
```

Visit: `http://localhost:3000`

---

## Routes

| Route | Description |
|-------|-------------|
| `GET /` | Homepage — product grid |
| `GET /product/:id` | Product detail page |
| `GET /admin/login` | Admin login |
| `GET /admin/dashboard` | Admin product list |
| `GET /admin/add-product` | Add product form |
| `POST /admin/add-product` | Create product |
| `GET /admin/edit/:id` | Edit product form |
| `POST /admin/edit/:id` | Update product |
| `GET /admin/delete/:id` | Delete product |
| `GET /admin/logout` | Logout |

## Tech Stack
- Node.js + Express
- MongoDB + Mongoose
- EJS templates
- express-session + connect-mongo
