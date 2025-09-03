# 📌 CRM Backend – End Module Assignment

## 1. Introduction
This project is a **Customer Relationship Management (CRM) Backend** developed as part of the backend development assignment.  
It demonstrates:
- RESTful API design  
- JWT authentication & authorization  
- CRUD operations for core CRM entities  
- Role-based access control  
- Error handling and Postman testing  

---

## 2. Project Structure
```
crm-backend/
├── app/
│   ├── controllers/   # Business logic (Auth, Users, Customers, Cases, Roles)
│   ├── models/        # Database models (Mongoose schemas)
│   ├── routes/        # API route definitions
│   ├── middleware/    # Auth, role checks, error handling
│   └── services/      # Token services, helpers
├── config/            # Database connection
├── docs/              # Documentation & Postman files
├── tests/             # Unit/integration tests (future)
├── .env.example       # Example environment variables
├── package.json       # Dependencies
└── app.js             # Application entry point
```

---

## 3. Environment Setup
1. Clone repository and install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure:
   ```env
   PORT=3000
   MONGO_URI=mongodb://127.0.0.1:27017/crm_dev
   JWT_SECRET=please-change-me
   JWT_EXPIRES_IN=1d
   ```
3. Start the application:
   ```bash
   npm start
   ```

---

## 4. API Endpoints

### 🔑 Authentication
- `POST /api/auth/register` → Register a user (username, email, password, role)
- `POST /api/auth/login` → Login with email & password (returns JWT)
- `GET /api/auth/me` → Get current logged-in user

### 👥 Users (Admin Only)
- `POST /api/users` → Create user
- `GET /api/users` → List users
- `GET /api/users/:id` → Get user by ID
- `PATCH /api/users/:id` → Update user
- `DELETE /api/users/:id` → Delete user

### 🧑‍🤝‍🧑 Customers
- `POST /api/customers` → Create customer
- `GET /api/customers` → List customers
- `GET /api/customers/:id` → Get customer by ID
- `PATCH /api/customers/:id` → Update customer
- `DELETE /api/customers/:id` → Delete customer

### 📂 Cases
- `POST /api/cases` → Create case
- `GET /api/cases` → List cases
- `GET /api/cases/:id` → Get case by ID
- `PATCH /api/cases/:id` → Update case
- `DELETE /api/cases/:id` → Delete case

### 🛡️ Roles (Admin Only)
- `POST /api/roles` → Create role
- `GET /api/roles` → List roles
- `GET /api/roles/:id` → Get role by ID
- `PATCH /api/roles/:id` → Update role
- `DELETE /api/roles/:id` → Delete role

---

## 5. Testing
- Import the Postman collection from `docs/postman/crm_postman_collection.json`
- Import environment from `docs/postman/crm_postman_environment.json`
- Run requests in this order:
  1. Healthcheck
  2. Register → Login → Me
  3. Customers CRUD
  4. Cases CRUD
  5. Users & Roles CRUD (Admin only)

---

---

✅ **The CRM backend is complete and functional.**
