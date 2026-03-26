# YourStore

YourStore is a production-ready full-stack ecommerce website for a spiritual crystal store. It features a Next.js frontend with Tailwind CSS and Zustand, a Node.js/Express backend with MongoDB, JWT authentication, Razorpay payments, and a modern UI.

## Tech Stack

| Frontend | Backend |
| --- | --- |
| Next.js + Tailwind + Zustand | Node.js + Express + MongoDB |

## Setup Instructions

1. Install dependencies in the root directory:
   ```bash
   npm install
   ```

2. Install dependencies in the backend directory:
   ```bash
   cd backend
   npm install
   ```

3. Copy the `.env.example` file to `.env` and fill in the necessary values.

4. Start the frontend development server:
   ```bash
   npm run dev
   ```

5. Start the backend server:
   ```bash
   node backend/server.js
   ```

## API Endpoints

- **GET /api/products**: Retrieve a list of products.
- **GET /api/products/:id**: Retrieve a specific product by ID.
- **POST /api/auth/login**: Authenticate a user and receive a JWT token.
- **POST /api/auth/register**: Register a new user.
- **POST /api/checkout**: Initiate a payment using Razorpay.

## Notes

- For Razorpay payments, ensure you have the necessary environment variables set up in your `.env` file.
- For Cloudinary image storage, follow the setup instructions provided by Cloudinary and update the environment variables accordingly.
