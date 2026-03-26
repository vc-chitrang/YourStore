You are a senior full-stack engineer and UI/UX expert.

Your task is to build a production-ready, pixel-perfect ecommerce website inspired by https://shubhanjalistore.com (a spiritual crystal ecommerce store selling healing products). The site focuses on emotional product presentation, clean UI, and high conversion design. ([Shubhanjali][1])

---

## 🎯 GOAL

Build a full-stack ecommerce application with:

Frontend: Next.js (React)
Backend: Node.js + Express
Database: MongoDB

The UI/UX must closely match a modern Shopify-style ecommerce store with:

* Clean layout
* Emotional storytelling product pages
* Mobile-first responsive design
* High conversion UX

---

## 🧱 TECH STACK REQUIREMENTS

Frontend:

* Next.js (App Router)
* Tailwind CSS
* Zustand (state management)
* Axios (API calls)

Backend:

* Node.js
* Express.js
* MongoDB + Mongoose

Other:

* JWT Authentication
* Razorpay payment integration
* Cloudinary (image storage)

---

## 📁 PROJECT STRUCTURE

Frontend:

* /app

  * /page (home)
  * /products/[id]
  * /category/[slug]
  * /cart
  * /checkout
* /components
* /lib
* /store

Backend:

* /controllers
* /models
* /routes
* /middlewares
* /config

---

## 🎨 UI/UX REQUIREMENTS (VERY IMPORTANT)

Design must replicate Shopify-style ecommerce layout:

GLOBAL:

* Font: Poppins or similar
* Rounded cards
* Soft shadows
* Pink / spiritual theme colors
* Clean spacing

COMPONENTS TO BUILD:

1. Navbar:

* Logo (left)
* Menu (Home, Shop, Categories)
* Search icon
* Cart icon
* Sticky on scroll

2. Hero Section:

* Full-width banner
* CTA button (Shop Now)
* Emotional text

3. Product Card:

* Image
* Name
* Price
* Add to cart button
* Hover effect

4. Category Section:

* Grid layout
* Clickable cards

5. Product Page:

* Image gallery
* Title + price
* Emotional description
* Add to cart
* Reviews section

6. Footer:

* Links
* Contact info
* Social icons

---

## 🛍️ FEATURES (MUST IMPLEMENT)

Core:

* Product listing
* Category filtering
* Search
* Cart system
* Checkout flow
* Order placement

User:

* Register / Login (JWT)
* User profile
* Order history

Admin:

* Add / edit products
* Manage orders

---

## 🔌 API DESIGN

Auth:
POST /api/auth/register
POST /api/auth/login

Products:
GET /api/products
GET /api/products/:id
POST /api/products (admin)

Cart:
POST /api/cart
GET /api/cart

Orders:
POST /api/orders
GET /api/orders/user

---

## 🧾 DATABASE SCHEMA

User:

* name
* email
* password
* role

Product:

* name
* description
* price
* images[]
* category
* stock

Order:

* userId
* items[]
* totalPrice
* status

---

## 💳 PAYMENT INTEGRATION

* Integrate Razorpay
* Create order from backend
* Verify payment signature
* Store transaction

---

## 🚀 PERFORMANCE OPTIMIZATION

* Lazy load images
* Use Next.js Image component
* SSR for product pages
* API caching

---

## 📱 RESPONSIVENESS

* Mobile-first design
* Tablet + desktop optimized
* Sticky bottom cart button (mobile)

---

## 🤖 BONUS FEATURES (OPTIONAL BUT PREFERRED)

* AI chatbot for product recommendation
* “Choose by intention” filter (Love, Money, Health)
* WhatsApp chat integration

---

## ⚠️ IMPORTANT RULES

* Do NOT copy original images or branding
* Create similar layout, not duplicate assets
* Write clean, modular, reusable code
* Follow best practices (separation of concerns)

---

## 🧪 DEVELOPMENT STEPS

Step 1: Setup frontend (Next.js + Tailwind)
Step 2: Build homepage UI
Step 3: Setup backend (Node.js + MongoDB)
Step 4: Connect APIs
Step 5: Implement cart + checkout
Step 6: Add authentication
Step 7: Payment integration
Step 8: Deploy

---

## 🎯 OUTPUT EXPECTATION

* Full working frontend + backend code
* Clean folder structure
* Reusable components
* Production-ready setup
* README explaining setup and usage

---

Act like a senior engineer and generate code step-by-step with explanations.
