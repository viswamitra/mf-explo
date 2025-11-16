# Mutual Fund Explorer

A Next.js application that allows you to search and explore Indian mutual funds using the public MF API.

## Features

- **Search Functionality**: Search for mutual funds by name (supports HDFC, SBI, ICICI, and 700+ other schemes)
- **Real-time Search**: Live autocomplete suggestions as you type
- **Detailed Information**: View comprehensive mutual fund details including:
  - Fund house name
  - Scheme type and category
  - Latest NAV (Net Asset Value)
  - Approximate 1-year returns
  - Historical NAV data
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with Tailwind CSS for a clean, professional look

## API

This project uses the free MF API: `https://api.mfapi.in/mf`

### Endpoints Used:
- `GET /mf` - Returns list of all mutual fund schemes
- `GET /mf/{schemeCode}` - Returns detailed information about a specific scheme

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

(Note: If port 3000 is already in use, Next.js will automatically use the next available port)

## How to Use

1. **Search for a Mutual Fund**:
   - Type the name of a mutual fund in the search box (e.g., "HDFC", "SBI", "ICICI")
   - Select from the autocomplete suggestions

2. **View Details**:
   - Click on any mutual fund from the search results
   - View comprehensive details including NAV history and returns

3. **Explore Different Funds**:
   - Search for different mutual funds to compare their performance

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **API**: MF API (https://api.mfapi.in/mf)

## Project Structure

```
mutual-fund-explorer/
├── app/
│   ├── page.tsx          # Main page with search and details
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── types/
│   └── mutual-fund.ts    # TypeScript type definitions
├── public/               # Static assets
└── package.json          # Dependencies and scripts
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
