# Myntra Clone — Full-Stack Application

A modern, responsive e-commerce web application inspired by Myntra, featuring a React 18 frontend and a serverless Express backend optimized for unified deployment on **Netlify**.

---

## 🌟 Key Features

- **🛍️ Product Catalog**: Filter by category (Men, Women, Kids, Beauty), search by product name/brand, and sort by Price (Low/High), Rating, and Featured.
- **🔍 Quick View & Gallery**: Interactive modal view with high-resolution image gallery selector, available sizes, colors, and product descriptions.
- **🛒 Shopping Bag & Wishlist**: Real-time bag summary with total calculations, item removal, and persistent state saved via `localStorage`.
- **⚡ Simulated Checkout**: Clean checkout form for order placement with instant order ID generation.
- **☁️ Serverless Express Backend**: Runs locally via Express and in production via Netlify Functions under a single origin (`/api/*`).

---

## 🏗️ Architecture

```
Myntra-clone-app/
├── client/                     # Frontend (React 18 + Vite)
│   ├── src/
│   │   ├── App.jsx             # Main Application Component & State
│   │   ├── main.jsx            # React DOM Entry
│   │   └── styles.css          # Modern Vanilla CSS Design System
│   ├── index.html
│   ├── package.json
│   └── vite.config.js          # Vite Config with local /api proxy
├── server/                     # Backend (Express API)
│   ├── app.js                  # Modular Express Application & Routes
│   ├── server.js               # Local Development Server Listener (Port 5000)
│   └── package.json
├── netlify/
│   └── functions/
│       └── api.js              # Netlify Serverless Function Handler
├── netlify.toml                # Netlify Build, Functions & Routing Config
├── .env.example
├── .gitignore
└── package.json                # Root Workspaces & Orchestration Config
```

---

## 🚀 Local Development

### Prerequisites
- Node.js (v18 or higher)
- npm (v9 or higher)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Locally (Full Stack)
```bash
npm run dev
```
- **Frontend**: [http://localhost:5174](http://localhost:5174)
- **Backend API**: [http://localhost:5000](http://localhost:5000)

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health status |
| `GET` | `/api/categories` | List of product categories |
| `GET` | `/api/products` | All products (supports `?category=` & `?search=`) |
| `GET` | `/api/products/:id` | Single product by ID |
| `POST` | `/api/orders` | Place order and receive order confirmation |

---

## 🚀 Netlify Deployment Guide

This project is configured for **100% Netlify Deployment** (both Frontend + Backend on a single platform).

### Build Settings
- **Base directory**: `.` (leave empty / root)
- **Build command**: `npm run build`
- **Publish directory**: `client/dist`
- **Functions directory**: `netlify/functions`

---

## ⚠️ Notes & Known Specifications
- **Data Persistence**: Uses an in-memory/mock product catalog and simulated checkout.
- **Authentication & Payments**: Simulated guest checkout; ready for future JWT and payment gateway integrations.
