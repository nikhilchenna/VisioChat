# VisioChat

VisioChat is a production-ready AI SaaS web application that allows users to upload images and seamlessly converse with an intelligent AI to analyze, decode, and understand any visual data. With a premium dark futuristic UI and multiple specialized analysis modes, VisioChat bridges the gap between vision and language.

![VisioChat Dashboard](https://raw.githubusercontent.com/visiochat/visiochat/main/public/placeholder-dashboard.png) *(Preview placeholder)*

## Features
- **Dynamic Image Analysis**: Drag and drop images instantly. Toggle between Detailed, OCR (Text Extraction), Technical, and Caption Generator modes.
- **AI Chat Assistant**: Talk to the contextual AI about your uploaded images using the Google Gemini model. 
- **Premium UI Layer**: Built entirely using absolute glassmorphism aesthetics, deep navy gradients, Framer Motion animations, and an interactive Sidebar.
- **Authentication & Security**: Fully secured using NextAuth.js. Users can register safely with encrypted local databases storing credit limitations.
- **Commercial SaaS Ready**: Built-in tiered limitations (Free vs Pro) handling analysis credits dynamically with a scalable MongoDB backplane.

## Tech Stack
- **Frontend**: React 19, Next.js 16 (App Router), Tailwind CSS v4, Framer Motion, Lucide React
- **Backend**: Node.js, Next.js API Routes, Google Generative AI (Gemini Flash 2.5)
- **Database**: MongoDB Atlas, Mongoose
- **Authentication**: NextAuth.js, bcryptjs

## Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/visiochat.git
cd visiochat
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root of your project and populate it with the following required secrets. **Never commit this file**.

```
# Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key

# MongoDB Atlas Database URI
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/visiochat?retryWrites=true&w=majority

# NextAuth Configuration
NEXTAUTH_SECRET=your_secret_crypto_string
NEXTAUTH_URL=http://localhost:3000
```

### 4. Run the Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Future Improvements
- **Stripe Payments Integration**: Build out the `/pricing` plan logic to automatically upgrade users to Pro using Stripe webhooks.
- **Save & Compare Mode**: Expand the database models to permanently retain user analysis history for historical comparisons.
- **Cloud Object Storage (AWS S3)**: Abstract image storing away from base64 memory uploads and use S3 buckets for large enterprise images.

---
*Developed with Next.js 16, TypeScript, and MongoDB.*
