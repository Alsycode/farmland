const multer = require('multer');

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB
  fileFilter: (req, file, cb) => {
    const allowedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    const allowedDocs = ['image/*', 'application/pdf'];
    
    if (file.fieldname === 'images' && allowedImages.includes(file.mimetype)) {
      cb(null, true);
    } else if (['masterPlan', 'descriptionFile'].includes(file.fieldname)) {
      if (allowedDocs.some(t => file.mimetype === t || file.mimetype.startsWith(t.split('*')[0]))) {
        cb(null, true);
      } else {
        cb(new Error(`Invalid file type for ${file.fieldname}: ${file.mimetype}`), false);
      }
    } else {
      cb(new Error('Invalid file field'), false);
    }
  }
});

const r2FieldsUpload = upload.fields([
  { name: 'images', maxCount: 6 },
  { name: 'masterPlan', maxCount: 1 },
  { name: 'descriptionFile', maxCount: 1 }
]);

module.exports = r2FieldsUpload;
