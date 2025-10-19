# DriveWise - AI-Powered Toyota Financing Advisor

DriveWise is a full-stack application designed to assist users in discovering personalized Toyota financing or leasing options based on their income, credit score, and lifestyle. The application combines smart finance simulations, AI-powered chat guidance, and car recommendations, all presented in a futuristic and user-friendly interface.

## Table of Contents

- [Features](#features)
- [Technologies](#technologies)
- [Getting Started](#getting-started)
- [Frontend Setup](#frontend-setup)
- [Backend Setup](#backend-setup)
- [Database Setup](#database-setup)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Finance Simulator**: Users can input their salary, credit score, and loan term to calculate and visualize monthly payments for leasing vs financing.
- **AI Chat Assistant**: An AI-powered assistant that explains financial trade-offs and guides users through the financing process.
- **Car Recommendation Engine**: Suggests Toyota models that fit the user's profile based on their preferences and inputs.
- **User Data Persistence**: User inputs and preferences are saved to a database for personalized experiences.
- **Responsive Design**: A clean, modern UI with animations and a glassmorphic design inspired by Toyota's branding.

## Technologies

- **Frontend**: React, TypeScript, Vite, Tailwind CSS, ShadCN UI, Framer Motion
- **Backend**: Cloudflare Workers, Node.js
- **Database**: Cloudflare D1 (SQLite-compatible)
- **CI/CD**: GitHub Actions

## Getting Started

To get started with DriveWise, follow the instructions below for setting up the frontend, backend, and database.

### Frontend Setup

1. Navigate to the `frontend` directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```

4. Open your browser and go to `http://localhost:3000`.

### Backend Setup

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Deploy the Cloudflare Worker:
   ```
   npx wrangler publish
   ```

### Database Setup

1. Navigate to the `database` directory:
   ```
   cd database
   ```

2. Run the SQL commands in `schema.sql` to create the necessary tables.

3. Optionally, run the `seed.sql` script to populate the database with initial data.

### Deployment

- The frontend is hosted on Cloudflare Pages. Ensure your project is connected to your Cloudflare account for automatic deployments.
- The backend is deployed using Cloudflare Workers via the Wrangler CLI.

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.