import express from 'express';
import upload from '../middleware/upload.middleware.js';
import {
  uploadLogs,
  getLogs,
} from '../controllers/log.controller.js';

const router = express.Router();

router.post('/upload', upload.single('file'), uploadLogs);
router.get('/', getLogs);

export default router;