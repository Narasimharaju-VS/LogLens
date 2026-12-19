import { z } from 'zod';
import Log from '../models/Log.model.js';
import { ApiError } from '../middleware/errorHandler.js';

// Validation rules for each log entry
const logSchema = z.object({
  level: z.enum(['INFO', 'WARN', 'ERROR', 'DEBUG']),
  service: z.string().trim().min(1).max(100),
  message: z.string().trim().min(1).max(5000),
  timestamp: z.coerce.date().optional(),
});

// Upload logs
export const uploadLogs = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Please upload a JSON file.',
      });
    }

    let logs;

    try {
      logs = JSON.parse(req.file.buffer.toString('utf-8'));
    } catch {
      return res.status(400).json({
        success: false,
        message: 'Invalid JSON file.',
      });
    }

    if (!Array.isArray(logs) || logs.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'The JSON file must contain a non-empty array of logs.',
      });
    }

    const validatedLogs = logs.map((log, index) => {
      const result = logSchema.safeParse(log);

      if (!result.success) {
        throw new Error(
          `Invalid log at index ${index}: ${result.error.issues
            .map((issue) => issue.message)
            .join(', ')}`
        );
      }

      return {
        ...result.data,
        source: 'upload',
      };
    });

    const savedLogs = await Log.insertMany(validatedLogs);

    res.status(201).json({
      success: true,
      message: 'Logs uploaded successfully.',
      data: {
        insertedCount: savedLogs.length,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Retrieve logs with search and severity filters
export const getLogs = async (req, res, next) => {
  try {
    const { q, level } = req.query;

    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(
      100,
      Math.max(1, Number.parseInt(req.query.limit, 10) || 20)
    );

    const filter = {};

    if (level) {
      const normalizedLevel = String(level).toUpperCase();

      if (!['INFO', 'WARN', 'ERROR', 'DEBUG'].includes(normalizedLevel)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid severity level.',
        });
      }

      filter.level = normalizedLevel;
    }

    if (q && String(q).trim()) {
      const escapedQuery = String(q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      filter.$or = [
        { message: { $regex: escapedQuery, $options: 'i' } },
        { service: { $regex: escapedQuery, $options: 'i' } },
      ];
    }

    const [logs, total] = await Promise.all([
      Log.find(filter)
        .sort({ timestamp: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),

      Log.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: {
        logs,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
        },
      },
    });
  } catch (error) {
    next(error);
  }
};