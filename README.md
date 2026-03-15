# Kitchen Hand Training Guide - BangPop Melbourne

A clean, modern, mobile-friendly training web app for new Kitchen Hand staff. Built with React, Vite, and Tailwind CSS.

## Features
- **Bilingual Support**: Easily toggle between Thai and English, or view both simultaneously.
- **Interactive Checklists**: Keep track of duties with checklists that save state locally.
- **Responsive Design**: Optimized for quick reading on mobile devices during shifts.
- **Priority Badges**: Visual indicators for urgent and routine tasks.
- **Serverless API Example**: Includes a Vercel serverless function demonstrating secure API key rotation.

## Tech Stack
- React 19
- Vite
- Tailwind CSS v4
- Lucide React (Icons)
- Vercel (Deployment)

## Setup & Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment Variables**:
   Copy `.env.example` to `.env` and fill in any required values.
   ```bash
   cp .env.example .env
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:3000`.

## Build for Production

To create a production build:
```bash
npm run build
```
The output will be in the `dist` directory.

## Deployment to Vercel

This project is configured for easy deployment on Vercel.

1. Push your code to a GitHub repository.
2. Log in to Vercel and create a new project from your repository.
3. Vercel will automatically detect Vite and configure the build settings.
4. Add your environment variables in the Vercel project settings:
   - `API_KEY_1`
   - `API_KEY_2`
   - `API_KEY_3`
5. Deploy!

### API Key Security Architecture
For security, API keys are **never** exposed in the frontend code. 
Instead, they are stored as environment variables in Vercel. 
The frontend communicates with a Vercel Serverless Function (`/api/example.ts`), which securely handles the API keys and implements rotation logic (trying Key 1, then Key 2, etc., if one fails).
