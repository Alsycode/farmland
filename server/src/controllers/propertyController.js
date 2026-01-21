// path: src/controllers/propertyController.js
const fs = require('fs');
const path = require('path');
const Property = require('../models/Property');
const User = require('../models/User'); // 
const Favorite = require('../models/Favorite');
//exists in PART 2
const Package = require("../models/Package")
const slugify = require('slugify');
const { validationResult } = require('express-validator');
const { s3Client, R2_BUCKET } = require('../config/r2');  // ✅ ADD THIS LINE
const { PutObjectCommand } = require('@aws-sdk/client-s3');
const Builder = require("../models/Builder")
/**
 * Helper: remove uploaded files from disk (safe)
 */
function removeFiles(files = []) {
  files.forEach((file) => {
    try {
      if (!file) return;
      const filePath = path.resolve(file);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    } catch (err) {
      // swallow errors - log in future (logger available in later chunk)
      // eslint-disable-next-line no-console
      console.warn('Failed to remove file', file, err.message);
    }
  });
}

/**
 * Create a new property/listing
 * - owner is taken from req.user
 */
// exports.createProperty = async (req, res) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) {
//     return res.status(422).json({ ok: false, errors: errors.array() });
//   }

//   const {
//     title,
//     description,
//     price,
//     area,
//     unit,
//     address,
//     status,

//     /* ===== SEO ===== */
//     seoTitle,
//     seoDescription,
//     highlights,
//     idealFor,
//     nearby,

//     /* ===== CLASSIFICATION ===== */
//     amenities,
//     facilities,
//     tags,

//     /* ===== LAND / LEGAL ===== */
//     landType,
//     documentsClear,
//     ownershipHistoryYears,

//     /* ===== STRUCTURED ===== */
//     waterSource,
//     roadType,
//     electricityAvailability,
//     facing,

//     /* ===== LOCATION ===== */
//     latitude,
//     longitude
//   } = req.body;

//   /* ================= SLUG ================= */

//   const baseSlug = slugify(title, { lower: true, strict: true });
//   let slug = baseSlug;
//   let count = 1;

//   while (await Property.exists({ slug })) {
//     slug = `${baseSlug}-${count++}`;
//   }

//   /* ================= PUBLISH GUARD ================= */

//   if (status === 'published' && (!seoTitle || !seoDescription)) {
//     return res.status(400).json({
//       ok: false,
//       message: 'SEO title and description are required to publish'
//     });
//   }

//   /* ================= CREATE PROPERTY ================= */

//   const property = new Property({
//     title,
//     slug,

//     description,
//     price,
//     area: area ? Number(area) : undefined,
//     unit,
//     address,

//     owner: req.user._id,

//     /* ===== SEO ===== */
//     seoTitle,
//     seoDescription,
//     highlights: normalizeArray(highlights),
//     idealFor: normalizeArray(idealFor),
//     nearby: normalizeNearby(nearby),

//     /* ===== CLASSIFICATION ===== */
//     amenities: normalizeArray(amenities),
//     facilities: normalizeArray(facilities),
//     tags: normalizeArray(tags),

//     /* ===== LEGAL ===== */
//     legal: {
//       landType,
//       documentsClear: documentsClear === 'true' || documentsClear === true,
//       ownershipHistoryYears: ownershipHistoryYears
//         ? Number(ownershipHistoryYears)
//         : undefined
//     },

//     /* ===== STRUCTURED ===== */
//     waterSource: normalizeArray(waterSource),
//     roadType,
//     electricityAvailability:
//       electricityAvailability === 'true' || electricityAvailability === true,
//     facing,

//     status: status || 'draft',

//     location:
//       latitude && longitude
//         ? {
//             type: 'Point',
//             coordinates: [Number(longitude), Number(latitude)]
//           }
//         : undefined
//   });

//   /* ================= FILES ================= */

//   if (req.files?.length) {
//     req.files.forEach((f) => {
//       if (f.fieldname === 'images') {
//         property.images.push({
//           url: `/uploads/listings/${f.filename}`,
//           filename: f.filename,
//           alt: `${title} agricultural land`
//         });
//       }

//       if (f.fieldname === 'masterPlan') {
//         property.masterPlan = {
//           url: `/uploads/master-plans/${f.filename}`
//         };
//       }

//       if (f.fieldname === 'descriptionFile') {
//         property.descriptionFile = {
//           url: `/uploads/brochures/${f.filename}`
//         };
//       }
//     });
//   }

//   await property.save();

//   return res.status(201).json({ ok: true, property });
// };


/* ================= CREATE PROPERTY ================= */

// exports.createProperty = async (req, res) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) {
//     return res.status(422).json({ ok: false, errors: errors.array() });
//   }

//   const {
//     title,
//     description,
//     price,
//     area,
//     unit,
//     address,
//     status,

//     /* ===== PACKAGE ===== */
//     packageId,

//     /* ===== SEO ===== */
//     seoTitle,
//     seoDescription,
//     highlights,
//     idealFor,
//     nearby,

//     /* ===== CLASSIFICATION ===== */
//     amenities,
//     facilities,
//     tags,

//     /* ===== LAND / LEGAL ===== */
//     landType,
//     documentsClear,
//     ownershipHistoryYears,

//     /* ===== STRUCTURED ===== */
//     waterSource,
//     roadType,
//     electricityAvailability,
//     facing,

//     /* ===== LOCATION ===== */
//     latitude,
//     longitude,

//     /* ===== MEDIA ===== */
//     videoUrl
//   } = req.body;

//   /* ================= PACKAGE VALIDATION ================= */

//   const pkg = await Package.findById(packageId);
//   if (!pkg) {
//     return res.status(400).json({
//       ok: false,
//       message: 'Invalid package selected'
//     });
//   }

//   const expiresAt = new Date();
//   expiresAt.setDate(expiresAt.getDate() + pkg.durationDays);

//   /* ================= SLUG ================= */

//   const baseSlug = slugify(title, { lower: true, strict: true });
//   let slug = baseSlug;
//   let count = 1;

//   while (await Property.exists({ slug })) {
//     slug = `${baseSlug}-${count++}`;
//   }

//   /* ================= PUBLISH GUARD ================= */

//   if (status === 'published' && (!seoTitle || !seoDescription)) {
//     return res.status(400).json({
//       ok: false,
//       message: 'SEO title and description are required to publish'
//     });
//   }

//   /* ================= CREATE PROPERTY ================= */

//   const property = new Property({
//     title,
//     slug,
//     description,
//     price,
//     area: area ? Number(area) : undefined,
//     unit,
//     address,

//     owner: req.user._id,

//     /* ===== PACKAGE SNAPSHOT ===== */
//     packageSnapshot: {
//       packageId: pkg._id,
//       name: pkg.name,
//       visibility: pkg.visibility,
//       permissions: pkg.permissions,
//       limits: pkg.limits,
//       expiresAt
//     },

//     /* ===== SEO ===== */
//     seoTitle,
//     seoDescription,
//     highlights: normalizeArray(highlights),
//     idealFor: normalizeArray(idealFor),
//     nearby: normalizeNearby(nearby),

//     /* ===== CLASSIFICATION ===== */
//     amenities: normalizeArray(amenities),
//     facilities: normalizeArray(facilities),
//     tags: normalizeArray(tags),

//     /* ===== LEGAL ===== */
//     legal: {
//       landType,
//       documentsClear: documentsClear === 'true' || documentsClear === true,
//       ownershipHistoryYears: ownershipHistoryYears
//         ? Number(ownershipHistoryYears)
//         : undefined
//     },

//     /* ===== STRUCTURED ===== */
//     waterSource: normalizeArray(waterSource),
//     roadType,
//     electricityAvailability:
//       electricityAvailability === 'true' || electricityAvailability === true,
//     facing,

//     status: status || 'draft',

//     location:
//       latitude && longitude
//         ? {
//             type: 'Point',
//             coordinates: [Number(longitude), Number(latitude)]
//           }
//         : undefined
//   });

//   /* ================= FILES ================= */

//   if (req.files?.length) {
//     const maxImages = pkg.limits.maxImages || 3;
//     let imageCount = 0;

//     req.files.forEach((f) => {
//       if (f.fieldname === 'images' && imageCount < maxImages) {
//         property.images.push({
//           url: `/uploads/listings/${f.filename}`,
//           filename: f.filename,
//           alt: `${title} agricultural land`
//         });
//         imageCount++;
//       }

//       if (f.fieldname === 'masterPlan') {
//         property.masterPlan = {
//           url: `/uploads/master-plans/${f.filename}`
//         };
//       }

//       if (f.fieldname === 'descriptionFile') {
//         property.descriptionFile = {
//           url: `/uploads/brochures/${f.filename}`
//         };
//       }
//     });
//   }

//   /* ================= VIDEO (PREMIUM ONLY) ================= */

//   if (pkg.permissions.showVideo && videoUrl) {
//     property.videos.push({
//       url: videoUrl,
//       provider: 'external'
//     });
//   }

//   await property.save();

//   return res.status(201).json({ ok: true, property });
// };

// exports.createProperty = 
//   async (req, res) => {
//   const errors = validationResult(req);
//   if (!errors.isEmpty()) {
//     return res.status(422).json({ ok: false, errors: errors.array() });
//   }

//   const {
//     title, description, price, area, unit, address, status, packageId,
//     seoTitle, seoDescription, highlights, idealFor, nearby,
//     amenities, facilities, tags, landType, documentsClear, ownershipHistoryYears,
//     waterSource, roadType, electricityAvailability, facing, latitude, longitude, videoUrl
//   } = req.body;

//   /* ================= PACKAGE VALIDATION ================= */
//   const pkg = await Package.findById(packageId);
//   if (!pkg) {
//     return res.status(400).json({ ok: false, message: 'Invalid package selected' });
//   }

//   const expiresAt = new Date();
//   expiresAt.setDate(expiresAt.getDate() + pkg.durationDays);

//   /* ================= SLUG ================= */
//   const baseSlug = slugify(title, { lower: true, strict: true });
//   let slug = baseSlug;
//   let count = 1;
//   while (await Property.exists({ slug })) {
//     slug = `${baseSlug}-${count++}`;
//   }

//   /* ================= PUBLISH GUARD ================= */
//   if (status === 'published' && (!seoTitle || !seoDescription)) {
//     return res.status(400).json({
//       ok: false,
//       message: 'SEO title and description are required to publish'
//     });
//   }

 
//   const property = new Property({
//     title, slug, description, price, area: area ? Number(area) : undefined,
//     unit, address, owner: req.user._id,
//     packageSnapshot: {
//       packageId: pkg._id, name: pkg.name, visibility: pkg.visibility,
//       permissions: pkg.permissions, limits: pkg.limits, expiresAt
//     },
//     seoTitle, seoDescription,
//     highlights: normalizeArray(highlights),
//     idealFor: normalizeArray(idealFor),
//     nearby: normalizeNearby(nearby),
//     amenities: normalizeArray(amenities),
//     facilities: normalizeArray(facilities),
//     tags: normalizeArray(tags),
//     legal: {
//       landType,
//       documentsClear: documentsClear === 'true' || documentsClear === true,
//       ownershipHistoryYears: ownershipHistoryYears ? Number(ownershipHistoryYears) : undefined
//     },
//     waterSource: normalizeArray(waterSource),
//     roadType, electricityAvailability: electricityAvailability === 'true' || electricityAvailability === true,
//     facing, status: status || 'draft',
//     location: latitude && longitude ? {
//       type: 'Point',
//       coordinates: [Number(longitude), Number(latitude)]
//     } : undefined
//   });


//   if (req.files?.length) {
//     const maxImages = pkg.limits.maxImages || 3;
//     let imageCount = 0;
//     const propertyId = property._id; // Will be generated on save

//     for (const f of req.files) {
//       try {
//         const timestamp = Date.now();
//         const safeFilename = f.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
//         let key, publicUrl;

//         // Generate R2-compatible URLs (use custom domain or Cloudflare CDN later)
//         const baseUrl = process.env.R2_PUBLIC_URL || `https://pub-xxx.r2.dev/`; // Update with your public bucket/domain

//         if (f.fieldname === 'images' && imageCount < maxImages) {
//           key = `properties/${propertyId}/images/${timestamp}-${safeFilename}`;
//           publicUrl = `${baseUrl}${key}`;
          
//           await s3Client.send(new PutObjectCommand({
//             Bucket: R2_BUCKET,
//             Key: key,
//             Body: f.buffer,
//             ContentType: f.mimetype,
//             CacheControl: 'public, max-age=31536000',
//             Metadata: { uploadedBy: req.user._id.toString() }
//           }));

//           property.images.push({
//             url: publicUrl,
//             key,
//             filename: f.originalname,
//             alt: `${title} agricultural land`,
//             mimetype: f.mimetype,
//             size: f.size
//           });
//           imageCount++;
//         }

//         if (f.fieldname === 'masterPlan') {
//           key = `properties/${propertyId}/masterplans/${timestamp}-${safeFilename}`;
//           publicUrl = `${baseUrl}${key}`;
          
//           await s3Client.send(new PutObjectCommand({
//             Bucket: R2_BUCKET,
//             Key: key,
//             Body: f.buffer,
//             ContentType: f.mimetype,
//             Metadata: { uploadedBy: req.user._id.toString() }
//           }));

//           property.masterPlan = { 
//             url: publicUrl, 
//             key,
//             filename: f.originalname,
//             mimetype: f.mimetype,
//             size: f.size 
//           };
//         }

//         if (f.fieldname === 'descriptionFile') {
//           key = `properties/${propertyId}/brochures/${timestamp}-${safeFilename}`;
//           publicUrl = `${baseUrl}${key}`;
          
//           await s3Client.send(new PutObjectCommand({
//             Bucket: R2_BUCKET,
//             Key: key,
//             Body: f.buffer,
//             ContentType: f.mimetype,
//             Metadata: { uploadedBy: req.user._id.toString() }
//           }));

//           property.descriptionFile = { 
//             url: publicUrl, 
//             key,
//             filename: f.originalname,
//             mimetype: f.mimetype,
//             size: f.size 
//           };
//         }
//       } catch (uploadError) {
//         console.error(`R2 upload failed for ${f.originalname}:`, uploadError);
//         // Log but continue - don't block property creation
//       }
//     }
//   }


//   if (pkg.permissions.showVideo && videoUrl) {
//     property.videos.push({
//       url: videoUrl,
//       provider: 'external'
//     });
//   }

//   await property.save();

//   return res.status(201).json({ ok: true, property });
// };
exports.createProperty = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(422).json({ ok: false, errors: errors.array() });
  }

  const {
    title,
    description,
    price,
    area,
    unit,
    address,
    status,
    packageId,
  // ✅ NEW
    seoTitle,
    seoDescription,
    highlights,
    idealFor,
    nearby,
    amenities,
    facilities,
    tags,
    landType,
    documentsClear,
    ownershipHistoryYears,
    waterSource,
    roadType,
    electricityAvailability,
    facing,
    latitude,
    longitude,
    videoUrl,
  } = req.body;

  /* ================= VALIDATE BUILDER ================= */
  const { builderId } = req.query;

  if (!builderId) {
    return res.status(400).json({
      ok: false,
      message: 'builderId is required',
    });
  }
  const builder = await Builder.findById(builderId);
  if (!builder) {
    return res.status(400).json({
      ok: false,
      message: 'Invalid builder selected',
    });
  }

  /* ================= PACKAGE VALIDATION ================= */
  const pkg = await Package.findById(packageId);
  if (!pkg) {
    return res.status(400).json({
      ok: false,
      message: 'Invalid package selected',
    });
  }

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + pkg.durationDays);

  /* ================= SLUG ================= */
  const baseSlug = slugify(title, { lower: true, strict: true });
  let slug = baseSlug;
  let count = 1;
  while (await Property.exists({ slug })) {
    slug = `${baseSlug}-${count++}`;
  }

  /* ================= PUBLISH GUARD ================= */
  if (status === 'published' && (!seoTitle || !seoDescription)) {
    return res.status(400).json({
      ok: false,
      message: 'SEO title and description are required to publish',
    });
  }

  /* ================= CREATE PROPERTY ================= */
  const property = new Property({
    title,
    slug,
    description,
    price: Number(price),
    area: area ? Number(area) : undefined,
    unit: unit || 'acre',
    address,

    builder: builder._id, // ✅ ASSOCIATED WITH BUILDER

    packageSnapshot: {
      packageId: pkg._id,
      name: pkg.name,
      visibility: pkg.visibility,
      permissions: pkg.permissions,
      limits: pkg.limits,
      expiresAt,
    },

    seoTitle,
    seoDescription,

    highlights: normalizeArray(highlights),
    idealFor: normalizeArray(idealFor),
    nearby: normalizeNearby(nearby),
    amenities: normalizeArray(amenities),
    facilities: normalizeArray(facilities),
    tags: normalizeArray(tags),

    legal: {
      landType,
      documentsClear: documentsClear === 'true' || documentsClear === true,
      ownershipHistoryYears: ownershipHistoryYears
        ? Number(ownershipHistoryYears)
        : undefined,
    },

    waterSource: normalizeArray(waterSource),
    roadType,
    electricityAvailability:
      electricityAvailability === 'true' || electricityAvailability === true,
    facing,

    status: status || 'draft',

    location:
      latitude && longitude
        ? {
            type: 'Point',
            coordinates: [Number(longitude), Number(latitude)],
          }
        : undefined,
  });

  /* ================= VIDEO (PREMIUM ONLY) ================= */
  if (pkg.permissions.showVideo && videoUrl?.trim()) {
    property.videos.push({
      url: videoUrl.trim(),
      provider: 'external',
    });
  }

  /* ================= FIRST SAVE ================= */
  try {
    await property.save();
  } catch (err) {
    console.error('Failed to save initial property:', err);
    return res.status(500).json({
      ok: false,
      message: 'Failed to create property',
    });
  }

  /* ================= UPDATE BUILDER STATS ================= */
  await Builder.findByIdAndUpdate(builder._id, {
    $inc: {
      totalProperties: 1,
      ...(pkg.name === 'Premium' && { totalPremiumProperties: 1 }),
    },
  });

  const propertyId = property._id.toString();

  /* ================= R2 UPLOADS ================= */
  const baseUrl = process.env.R2_PUBLIC_URL;
  if (!baseUrl) {
    throw new Error('R2_PUBLIC_URL is not set');
  }

  if (req.files && Object.keys(req.files).length > 0) {
    const maxImages = pkg.limits.maxImages || 3;
    let imageCount = 0;

    const uploadFile = async (f, folder) => {
      const timestamp = Date.now();
      const safeName = f.originalname.replace(/[^a-zA-Z0-9.-]/g, '_');
      const key = `properties/${propertyId}/${folder}/${timestamp}-${safeName}`;
      const publicUrl = `${baseUrl}/${key}`;

      await s3Client.send(
        new PutObjectCommand({
          Bucket: process.env.R2_BUCKET,
          Key: key,
          Body: f.buffer,
          ContentType: f.mimetype,
          CacheControl: 'public, max-age=31536000',
        })
      );

      return {
        publicUrl,
        key,
        filename: f.originalname,
        mimetype: f.mimetype,
        size: f.size,
      };
    };

    try {
      if (Array.isArray(req.files.images)) {
        for (const f of req.files.images) {
          if (imageCount >= maxImages) break;

          const meta = await uploadFile(f, 'images');
          property.images.push({
            url: meta.publicUrl,
            key: meta.key,
            filename: meta.filename,
            alt: `${title} image`,
            mimetype: meta.mimetype,
            size: meta.size,
          });
          imageCount++;
        }
      }

      if (req.files.masterPlan?.[0]) {
        const meta = await uploadFile(req.files.masterPlan[0], 'masterplans');
        property.masterPlan = meta;
      }

      if (req.files.descriptionFile?.[0]) {
        const meta = await uploadFile(req.files.descriptionFile[0], 'brochures');
        property.descriptionFile = meta;
      }

      await property.save();
    } catch (err) {
      console.error('File upload error:', err);
    }
  }

  return res.status(201).json({ ok: true, property });
};
/* ================= HELPERS ================= */

function normalizeArray(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input.map((s) => s.trim());
  return input.split(',').map((s) => s.trim());
}

function normalizeNearby(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input;

  return input.split(',').map((item) => {
    const [label, distance] = item.split('|');
    return {
      label: label?.trim(),
      distance: distance?.trim()
    };
  });
}

/* ================= HELPERS ================= */

function normalizeArray(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input.map((s) => s.trim());
  return input.split(',').map((s) => s.trim());
}

function normalizeNearby(input) {
  if (!input) return [];
  if (Array.isArray(input)) return input;

  /**
   * Expected format:
   * "Mandya Town|8 km, NH-275|3 km"
   */
  return input.split(',').map((item) => {
    const [label, distance] = item.split('|');
    return {
      label: label?.trim(),
      distance: distance?.trim()
    };
  });
} 


/**
 * Get single property by id (increment view optionally)
 */
exports.getProperty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id).populate('builder', 'name email role').lean();
    console.log("xxxxxxxxx",property)
    if (!property) return res.status(404).json({ ok: false, error: 'Property not found' });

    // Optionally increment views asynchronously (fire-and-forget)
    Property.findByIdAndUpdate(id, { $inc: { views: 1 } }).exec();

    return res.json({ ok: true, property });
  } catch (err) {
    return next(err);
  }
};

/**
 * Query listings with pagination, filters, search, sort
 * Query params:
 *  - page, limit
 *  - q (text search)
 *  - minPrice, maxPrice
 *  - status
 *  - tags (comma separated)
 *  - owner
 *  - sort (e.g., price:asc, price:desc, createdAt:desc)
 */
// exports.listProperties = async (req, res, next) => {
//   try {
//     const {
//       page = 1,
//       limit = 12,
//       q,
//       minPrice,
//       maxPrice,
//       status,
//       tags,
//       owner,
//       sort = 'createdAt:desc'
//     } = req.query;

//     const filters = {};
//     if (q) {
//       filters.$text = { $search: q };
//     }
//     if (minPrice) filters.price = { ...filters.price, $gte: Number(minPrice) };
//     if (maxPrice) filters.price = { ...filters.price, $lte: Number(maxPrice) };
//     if (status) filters.status = status;
//     if (tags) filters.tags = { $in: tags.split(',').map(t => t.trim()) };
//     if (owner) filters.owner = owner;

//     // parse sort
//     const [sortField, sortOrder] = sort.split(':');
//     const sortObj = {};
//     sortObj[sortField || 'createdAt'] = sortOrder === 'asc' ? 1 : -1;

//     const pageNum = Math.max(Number(page) || 1, 1);
//     const perPage = Math.min(Number(limit) || 12, 100);

//     const query = Property.find(filters).sort(sortObj).skip((pageNum - 1) * perPage).limit(perPage).populate('owner', 'name email');

//     const [items, total] = await Promise.all([
//       query.exec(),
//       Property.countDocuments(filters)
//     ]);
// console.log("itemsssss",items)
//     return res.json({
//       ok: true,
//       meta: { page: pageNum, perPage, total, totalPages: Math.ceil(total / perPage) },
//       items
//     });
//   } catch (err) {
//     return next(err);
//   }
// };


const BASIC_BEHAVIOR = {
  visibility: {
    priorityRank: 0,
    showOnHomepage: false,
    featured: false
  },
  permissions: {
    showVideo: false,
    showContact: false,
    showExactLocation: false
  },
  limits: {
    maxImages: 3
  }
};

// exports.listProperties = async (req, res, next) => {
//   try {
//     const {
//       page = 1,
//       limit = 12,
//       q,
//       listingType,
//       amenities,
//       minPrice,
//       maxPrice,
//       minArea,
//       maxArea,
//       location,
//       sort = 'createdAt:desc'
//     } = req.query;

//     /* ================= BASE FILTER ================= */
//     const filters = { status: 'published' };

//     /* ================= TEXT SEARCH ================= */
//     const searchTerms = [];
//     if (q) searchTerms.push(q);
//     if (location) searchTerms.push(location);

//     if (searchTerms.length) {
//       filters.$text = { $search: searchTerms.join(' ') };
//     }

//     /* ================= LISTING TYPE ================= */
//     if (listingType) {
//       const types = Array.isArray(listingType)
//         ? listingType
//         : String(listingType).split(',');
//       filters.listingType = { $in: types };
//     }

//     /* ================= AMENITIES ================= */
//     if (amenities) {
//       const list = Array.isArray(amenities)
//         ? amenities
//         : String(amenities).split(',');
//       filters.amenities = { $all: list };
//     }

//     /* ================= PRICE RANGE ================= */
//     if (minPrice || maxPrice) {
//       filters.price = {};
//       if (minPrice) filters.price.$gte = Number(minPrice);
//       if (maxPrice) filters.price.$lte = Number(maxPrice);
//     }

//     /* ================= AREA RANGE ================= */
//     if (minArea || maxArea) {
//       filters.area = {};
//       if (minArea) filters.area.$gte = Number(minArea);
//       if (maxArea) filters.area.$lte = Number(maxArea);
//     }

//     /* ================= PAGINATION ================= */
//     const pageNum = Math.max(Number(page) || 1, 1);
//     const perPage = Math.min(Number(limit) || 12, 100);
//     const skip = (pageNum - 1) * perPage;

//     /* ================= QUERY ================= */
//     const query = Property.find(filters)
//       .skip(skip)
//       .limit(perPage)
//       .populate('owner', 'name email');

//     const [items, total] = await Promise.all([
//       query.exec(),
//       Property.countDocuments(filters)
//     ]);

//     const now = new Date();

//     /* ================= APPLY EFFECTIVE PACKAGE ================= */
//     const itemsWithEffectivePackage = items.map((p) => {
//       const obj = p.toObject();

//       const snapshot = obj.packageSnapshot;
//       let effectivePackage = BASIC_BEHAVIOR;

//       if (
//         snapshot &&
//         snapshot.expiresAt &&
//         new Date(snapshot.expiresAt) > now
//       ) {
//         effectivePackage = snapshot;
//       }

//       return {
//         ...obj,
//         effectivePackage
//       };
//     });

//     /* ================= SORT BY PACKAGE PRIORITY ================= */
//     itemsWithEffectivePackage.sort((a, b) => {
//       const rankA = a.effectivePackage.visibility?.priorityRank || 0;
//       const rankB = b.effectivePackage.visibility?.priorityRank || 0;

//       if (rankA !== rankB) return rankB - rankA;
//       return new Date(b.createdAt) - new Date(a.createdAt);
//     });

//     /* ================= GUEST USER ================= */
//     if (!req.user) {
//       return res.json({
//         ok: true,
//         meta: {
//           page: pageNum,
//           perPage,
//           total,
//           totalPages: Math.ceil(total / perPage)
//         },
//         items: itemsWithEffectivePackage
//       });
//     }

//     /* ================= LOGGED-IN USER (FAVORITES) ================= */

//     const favorites = await Favorite.find({ user: req.user._id })
//       .select('property')
//       .lean();

//     const favSet = new Set(
//       favorites.map(f => f.property.toString())
//     );

//     const itemsWithFavorites = itemsWithEffectivePackage.map(p => ({
//       ...p,
//       isFavorited: favSet.has(p._id.toString())
//     }));

//     return res.json({
//       ok: true,
//       meta: {
//         page: pageNum,
//         perPage,
//         total,
//         totalPages: Math.ceil(total / perPage)
//       },
//       items: itemsWithFavorites
//     });
//   } catch (err) {
//     return next(err);
//   }
// };
exports.listProperties = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 12,
      q,
      listingType,
      amenities,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      location,
      state,                    // ← NEW: State filter from frontend dropdown
      sort = 'createdAt:desc'
    } = req.query;

    /* ================= BASE FILTER ================= */
    const filters = { status: 'published' };

    /* ================= TEXT SEARCH ================= */
    const searchTerms = [];
    if (q) searchTerms.push(q);
    if (location) searchTerms.push(location);

    if (searchTerms.length) {
      filters.$text = { $search: searchTerms.join(' ') };
    }

    /* ================= LISTING TYPE ================= */
    if (listingType) {
      const types = Array.isArray(listingType)
        ? listingType
        : String(listingType).split(',');
      filters.listingType = { $in: types };
    }

    /* ================= AMENITIES ================= */
    if (amenities) {
      const list = Array.isArray(amenities)
        ? amenities
        : String(amenities).split(',');
      filters.amenities = { $all: list };
    }

    /* ================= PRICE RANGE ================= */
    if (minPrice || maxPrice) {
      filters.price = {};
      if (minPrice) filters.price.$gte = Number(minPrice);
      if (maxPrice) filters.price.$lte = Number(maxPrice);
    }

    /* ================= AREA RANGE ================= */
    if (minArea || maxArea) {
      filters.area = {};
      if (minArea) filters.area.$gte = Number(minArea);
      if (maxArea) filters.area.$lte = Number(maxArea);
    }

    /* ================= STATE FILTER - NEW ================= */
    if (state && state.trim() !== '' && state !== 'All States') {
      // Use regex to match the state as the last part after comma
      // Example address: "Near Nanjangud Road, Mysore District, Karnataka 571301"
      // We want to match "Karnataka" (trimmed) at the end, before optional PIN
      const stateRegex = new RegExp(`,\\s*${state.trim()}\\s*(?:\\d{6})?$`, 'i');
      
      filters.address = { $regex: stateRegex };
    }

    /* ================= PAGINATION ================= */
    const pageNum = Math.max(Number(page) || 1, 1);
    const perPage = Math.min(Number(limit) || 12, 100);
    const skip = (pageNum - 1) * perPage;

    /* ================= QUERY ================= */
    const query = Property.find(filters)
      .skip(skip)
      .limit(perPage)
      .populate('builder', 'name email');

    const [items, total] = await Promise.all([
      query.exec(),
      Property.countDocuments(filters)
    ]);

    const now = new Date();

    /* ================= APPLY EFFECTIVE PACKAGE ================= */
    const itemsWithEffectivePackage = items.map((p) => {
      const obj = p.toObject();

      const snapshot = obj.packageSnapshot;
      let effectivePackage = BASIC_BEHAVIOR;

      if (
        snapshot &&
        snapshot.expiresAt &&
        new Date(snapshot.expiresAt) > now
      ) {
        effectivePackage = snapshot;
      }

      return {
        ...obj,
        effectivePackage
      };
    });

    /* ================= SORT BY PACKAGE PRIORITY ================= */
    itemsWithEffectivePackage.sort((a, b) => {
      const rankA = a.effectivePackage.visibility?.priorityRank || 0;
      const rankB = b.effectivePackage.visibility?.priorityRank || 0;

      if (rankA !== rankB) return rankB - rankA;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    /* ================= GUEST USER ================= */
    if (!req.user) {
      return res.json({
        ok: true,
        meta: {
          page: pageNum,
          perPage,
          total,
          totalPages: Math.ceil(total / perPage)
        },
        items: itemsWithEffectivePackage
      });
    }

    /* ================= LOGGED-IN USER (FAVORITES) ================= */
    const favorites = await Favorite.find({ user: req.user._id })
      .select('property')
      .lean();

    const favSet = new Set(
      favorites.map(f => f.property.toString())
    );

    const itemsWithFavorites = itemsWithEffectivePackage.map(p => ({
      ...p,
      isFavorited: favSet.has(p._id.toString())
    }));

    return res.json({
      ok: true,
      meta: {
        page: pageNum,
          perPage,
          total,
          totalPages: Math.ceil(total / perPage)
        },
        items: itemsWithFavorites
    });
  } catch (err) {
    return next(err);
  }
};
/**
 * Update property by id.
 * - Only owner, manager, or admin can update. (Enforced by route RBAC)
 * - If new files uploaded, append to images array.
 */
exports.updateProperty = async (req, res, next) => {
  try {
    const { id } = req.params;

    // validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(422).json({ ok: false, errors: errors.array() });

    const property = await Property.findById(id);
    if (!property) return res.status(404).json({ ok: false, error: 'Property not found' });

    // Only allow owner or admin/manager (route-level guard should already ensure role; additional check for owner)
    if (req.user.role === 'user' && property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ ok: false, error: 'Forbidden: not property owner' });
    }

    // Allowed updatable fields:
    const updatable = ['title', 'description', 'price', 'area', 'unit', 'address', 'amenities', 'tags', 'status', 'metadata'];
    updatable.forEach((f) => {
      if (f in req.body) {
        // handle arrays for tags/amenities
        if ((f === 'amenities' || f === 'tags') && typeof req.body[f] === 'string') {
          property[f] = req.body[f].split(',').map(s => s.trim());
        } else {
          property[f] = req.body[f];
        }
      }
    });

    // location update
    const { latitude, longitude } = req.body;
    if (latitude && longitude) {
      property.location = { type: 'Point', coordinates: [Number(longitude), Number(latitude)] };
    }

    // append uploaded images if any
    if (req.files && req.files.length) {
      const newImages = req.files.map((f) => ({
        url: `/uploads/listings/${f.filename}`,
        filename: f.filename
      }));
      property.images = property.images.concat(newImages);
    }

    await property.save();

    return res.json({ ok: true, property });
  } catch (err) {
    return next(err);
  }
};

/**
 * Delete property - removes document and deletes files from disk (if any)
 */
exports.deleteProperty = async (req, res, next) => {
  try {
    const { id } = req.params;
    const property = await Property.findById(id);
    if (!property) return res.status(404).json({ ok: false, error: 'Property not found' });

    // Authorization: owner or manager/admin
    if (req.user.role === 'user' && property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ ok: false, error: 'Forbidden: not property owner' });
    }

    // Remove images from disk
    const filesToRemove = property.images.map(img => path.join(process.cwd(), 'uploads', 'listings', img.filename));
    removeFiles(filesToRemove);

    await property.remove();

    return res.json({ ok: true, message: 'Property deleted' });
  } catch (err) {
    return next(err);
  }
};

/**
 * Delete a single image from a property
 * - Accepts filename param
 * - Only owner or manager/admin can delete
 */
exports.deleteImage = async (req, res, next) => {
  try {
    const { id, filename } = req.params;
    const property = await Property.findById(id);
    if (!property) return res.status(404).json({ ok: false, error: 'Property not found' });

    if (req.user.role === 'user' && property.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ ok: false, error: 'Forbidden: not property owner' });
    }

    const imageIndex = property.images.findIndex(img => img.filename === filename);
    if (imageIndex === -1) return res.status(404).json({ ok: false, error: 'Image not found on property' });

    const [removed] = property.images.splice(imageIndex, 1);
    await property.save();

    // delete file from disk
    const filePath = path.join(process.cwd(), 'uploads', 'listings', removed.filename);
    removeFiles([filePath]);

    return res.json({ ok: true, message: 'Image removed' });
  } catch (err) {
    return next(err);
  }
};
/**
 * Get properties by listing type (Trending / Featured / Upcoming)
 * Reusable internal helper
 */
const getByListingType = async (req, res, next, type) => {
  try {
    const { limit = 10 } = req.query;

    const items = await Property.find({
      listingType: type,
      status: 'published'
    })
      .sort({ createdAt: -1 })
      .limit(Number(limit))
      .populate('owner', 'name email')
      .lean();

    return res.json({
      ok: true,
      listingType: type,
      count: items.length,
      items
    });
  } catch (err) {
    return next(err);
  }
};

/**
 * GET /api/properties/trending
 */
exports.getTrendingProperties = (req, res, next) =>
  getByListingType(req, res, next, 'trending');

/**
 * GET /api/properties/featured
 */
exports.getFeaturedProperties = (req, res, next) =>
  getByListingType(req, res, next, 'featured');

/**
 * GET /api/properties/upcoming
 */
exports.getUpcomingProperties = (req, res, next) =>
  getByListingType(req, res, next, 'upcoming');
