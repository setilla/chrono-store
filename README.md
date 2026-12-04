# Chrono Store

A responsive watch e-commerce storefront built with Next.js. Browse a curated watch collection, filter products, view product details, manage a shopping cart, and subscribe to the newsletter.

## Demo

**Live demo:** https://chrono-store.vercel.app

![Chrono Store homepage](public/images/demo.png)

## Features

- Responsive storefront with light and dark themes
- Product catalog with search, brand, and price filters
- Product detail pages and featured products
- Shopping cart with quantity controls and browser-side persistence
- Newsletter signup endpoint
- Product and home-content API routes
- SEO metadata, sitemap, robots rules, and structured product data

## Built with

- [Next.js](https://nextjs.org/) (App Router)
- [React](https://react.dev/) and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Redux Toolkit](https://redux-toolkit.js.org/) for cart state

## Run locally

### Requirements

- Node.js 20 or later
- npm

### Setup

```bash
git clone https://github.com/YOUR_USERNAME/chrono-store.git
cd chrono-store
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The store initializes its sample data in `data/store.json` the first time the server needs it. You do not need a database to run the project locally.

To create and run a production build:

```bash
npm run build
npm start
```

## Configuration

| Variable               | Required | Description                                                                                                                |
| ---------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | No       | Canonical site URL used for metadata and structured data. Defaults to `https://Chrono.com`; set this to your deployed URL. |
| `REVALIDATE_SECRET`    | No       | Bearer token required by `POST /api/revalidate`. Set a strong secret when using that endpoint.                             |

For local environment-specific values, create a `.env.local` file in the project root. Never commit real secrets.

## API overview

| Method          | Endpoint                     | Purpose                                                                                             |
| --------------- | ---------------------------- | --------------------------------------------------------------------------------------------------- |
| `GET`           | `/api/products`              | List products; supports `q`, `brand`, `minPrice`, `maxPrice`, `page`, and `limit` query parameters. |
| `POST`          | `/api/products`              | Add a product.                                                                                      |
| `GET`           | `/api/products/:id`          | Get a product by ID.                                                                                |
| `PUT`, `DELETE` | `/api/products/:id`          | Update or remove a product.                                                                         |
| `GET`           | `/api/home`                  | Get home page content.                                                                              |
| `GET`, `PUT`    | `/api/home/content`          | Read or update home page content.                                                                   |
| `GET`, `PUT`    | `/api/home/content/:section` | Read or update a home page section.                                                                 |
| `POST`          | `/api/subscribe`             | Subscribe an email address to the local store data.                                                 |
| `POST`          | `/api/revalidate`            | Revalidate home page data. Requires `Authorization: Bearer <REVALIDATE_SECRET>`.                    |

The default product and subscriber storage uses a local JSON file at `data/store.json`. This is convenient for local development. For deployment, use persistent storage appropriate to your hosting platform; many serverless filesystems are ephemeral and are not suitable for durable writes.

## Deployment

Deploy on a Node.js hosting platform that supports Next.js (for example, Vercel). Configure `NEXT_PUBLIC_SITE_URL` to your public site address and `REVALIDATE_SECRET` if you use the revalidation endpoint. Check that your chosen hosting environment provides persistent storage before relying on the JSON-backed product and subscriber data.

## Project structure

```text
src/
  app/          Next.js routes, pages, and API handlers
  components/   Storefront UI and page components
  constants/    Seed home content and watch images
  lib/          Cart state, store data access, and cache helpers
  services/     Client-side API services
  types/        Shared TypeScript types
public/         Static assets
```
