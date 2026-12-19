import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (_req, file, cb) => {
  const isJson =
    file.mimetype === 'application/json' ||
    file.originalname.toLowerCase().endsWith('.json');

  if (!isJson) {
    return cb(new Error('Only JSON files are allowed.'));
  }

  cb(null, true);
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2 MB
    files: 1,
  },
});

export default upload;