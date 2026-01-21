// path: src/app.js
/**
 * Creates and exports the Express `app` without listening.
 * This allows tests to import the app and run supertest against it.
 *
 * Note: index.js will import this file and start listening.
 */
const express = require('express');
const dotenv = require('dotenv');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('path');
const builderRoutes  = require("./routes/builderRoutes")
dotenv.config();

const { requestLogger } = require('./middleware/requestLogger');
const requestIdMiddleware = require('./middleware/requestId');
const { createRateLimiter } = require('./middleware/rateLimiter');
const { errorHandler, notFoundHandler } = require('./middleware/errorHandler');

const routes = require('./routes');
const blogRoutes = require('./routes/blogRoutes');
const propertyRoutes = require("./routes/propertyRoutes") 
const packageRoutes = require("./routes/packageRoutes")
const contactRoutes = require("./routes/contactRoutes")
function createApp() {
  const app = express();

  // Request id
  app.use(requestIdMiddleware);

  // Security
  app.use(helmet());

  // // CORS
  // app.use(cors({ origin: true, credentials: true }));
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, etc.)
    if (!origin) return callback(null, true);
    
    const allowedOrigins = [
      'http://localhost:5173',
      'http://localhost:5174', 
      'http://localhost:5175',
      'http://127.0.0.1:5173',
      'http://localhost:3000',
      'https://farmland-edd9.vercel.app',
      'https://farmland-ym5b.onrender.com',  // ✅ Add Render URL
      'https://*.vercel.app',                // ✅ Wildcard for Vercel previews
      'https://*.onrender.com'               // ✅ Wildcard for Render previews
    ];
    
    if (allowedOrigins.includes(origin) || 
        allowedOrigins.some(allowed => origin.match(new RegExp(allowed.replace(/\*/g, '.*'))))) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  optionsSuccessStatus: 200
}));

  // Logging
  app.use(requestLogger);

  // Parsers
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
  app.use(cookieParser());

  // Global rate limiting
  app.use(createRateLimiter());

  // Serve uploads (for local dev)
  const UPLOADS_FOLDER = process.env.UPLOADS_FOLDER || 'uploads';
  app.use('/uploads', express.static(path.join(process.cwd(), UPLOADS_FOLDER), { index: false }));

  // API routes
  app.use('/api', routes);
app.use('/api/blogs', blogRoutes);
app.use('/api/properties', propertyRoutes);
app.use('/api/packages', packageRoutes);
app.use('/api/builders', builderRoutes);
app.use("/api/contact",contactRoutes)
  // Root redirect
  app.get('/', (req, res) => res.redirect('/api/healthz'));

  // 404 and error handlers
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = createApp();
