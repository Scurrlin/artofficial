import express from 'express';
import cors from 'cors';
import { MemoryStore, ipKeyGenerator, rateLimit } from 'express-rate-limit';

import connectDB from './mongodb/connect.js';
import postRoutes from './routes/postRoutes.js';
import imageRoutes from './routes/imageRoutes.js';

// Validate required environment variables
const requiredEnvVars = [
  'MONGODB_URL',
  'PORT',
  'OPENAI_API_KEY',
  'GOOGLE_API_KEY',
  'REPLICATE_API_TOKEN',
  'CLOUDINARY_CLOUD_NAME',
  'CLOUDINARY_API_KEY',
  'CLOUDINARY_API_SECRET',
];

const missingEnvVars = requiredEnvVars.filter((varName) => !process.env[varName]);

if (missingEnvVars.length > 0) {
  console.error('❌ Missing required environment variables:');
  missingEnvVars.forEach((varName) => console.error(`   - ${varName}`));
  console.error('\nPlease add these to your .env file and restart the server.');
  process.exit(1);
}

const app = express();

app.set('trust proxy', 1);

// Configure CORS with specific origins
const allowedOrigins = [
  'https://www.artofficial.fun',
  'https://artofficial.fun',
  'http://localhost:5173',
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified origin.';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  credentials: true,
}));

// Render's own proxies sit behind Cloudflare, so req.ip can be a proxy that changes between requests.
// Cloudflare sets this header to the visitor's address. Local requests don't have it.
const visitorKey = (req) => ipKeyGenerator(req.get('cf-connecting-ip') || req.ip);

const postLimiter = rateLimit({
  keyGenerator: visitorKey,
  windowMs: 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many posts, please try again later.' },
});

// Limits run before the JSON parsers so rejected requests skip parsing the body
app.post('/api/v1/post', postLimiter);

// Posts carry the image itself, so they need far more than the default 100kb
app.use('/api/v1/post', express.json({ limit: '10mb' }), postRoutes);

const imageLimiter = rateLimit({
  keyGenerator: visitorKey,
  windowMs: 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' },
});

const dailyImageStore = new MemoryStore();

// Per-visitor share of the global 50/day cap
const dailyImageLimiter = rateLimit({
  store: dailyImageStore,
  requestPropertyName: 'dailyImageLimit',
  keyGenerator: visitorKey,
  windowMs: 24 * 60 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'You have reached your daily limit (10 images). Please try again tomorrow!' },
});

// Failed generations don't count. skipFailedRequests would also give back cancelled ones, which still cost money.
const refundFailedImage = (req, res, next) => {
  res.once('finish', () => {
    if (res.statusCode >= 400 && req.dailyImageLimit) dailyImageStore.decrement(req.dailyImageLimit.key);
  });
  next();
};

app.post('/api/v1/image', refundFailedImage, dailyImageLimiter);

app.use('/api/v1/image', imageLimiter, express.json(), imageRoutes);

app.get('/', (req, res) => {
  res.redirect(301, 'https://www.artofficial.fun');
});

const startServer = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);

    app.listen(process.env.PORT, () => console.log("Server started on port", process.env.PORT ));
  } catch (error) {
    console.error('Error starting the server:', error);
  }
};

startServer();