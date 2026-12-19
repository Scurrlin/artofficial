# Art/official
A full MERN stack [AI image generator](https://www.artofficial.fun/) featuring cutting edge models from OpenAI, Google, and Black Forest Labs.

![banner_image](/client/public/Artofficial_thumbnail-min.png)

## Technologies Used
* GPT Image 2.6 Sunburst (OpenAI)
* Nano Banana 3 (Google)
* FLUX 3.1 (Black Forest Labs)
* Cloudinary
* React 19 + Vite
* Tailwind CSS 4
* MongoDB
* Express
* Node.js 24 (pinned in `.nvmrc`)
* Hostinger

## Environment Variables

### Client (`client/.env`)

```
VITE_BACKEND_URL="https://your-backend-url.com"
```

### Server (`server/.env`)

`npm start` and `npm run dev` load this file with Node's built-in `--env-file-if-exists` flag, so there is no dotenv dependency. On Render, set these in the dashboard instead.

```
OPENAI_API_KEY=your-openai-api-key
GOOGLE_API_KEY=your-google-api-key
REPLICATE_API_TOKEN=your-replicate-api-token
PORT=8080
MONGODB_URL=your-mongodb-connection-string
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-api-key
CLOUDINARY_API_SECRET=your-cloudinary-api-secret
```

## Testing

The client directory includes a multi-layer test suite built with **Vitest**, **Testing Library**, and **Playwright**. Here's how to run it:

### Setup

```bash
cd client
npm install
npx playwright install chromium
```

### Run unit / component tests

```bash
npm test
```

Watch mode (re-runs on file changes):

```bash
npm run test:watch
```

### Run the end-to-end browser test

Requires the Vite dev server (started automatically by Playwright):

```bash
npm run test:e2e
```