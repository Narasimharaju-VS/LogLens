import mongoose from 'mongoose';

const logSchema = new mongoose.Schema(
  {
    level: {
      type: String,
      required: [true, 'Log level is required'],
      enum: ['INFO', 'WARN', 'ERROR', 'DEBUG'],
      uppercase: true,
      trim: true,
    },

    service: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true,
      maxlength: [100, 'Service name cannot exceed 100 characters'],
    },

    message: {
      type: String,
      required: [true, 'Log message is required'],
      trim: true,
      maxlength: [5000, 'Log message cannot exceed 5000 characters'],
    },

    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },

    source: {
      type: String,
      enum: ['upload', 'api'],
      default: 'upload',
    },
  },
  {
    timestamps: true,
  }
);

// Database indexes for faster searching and filtering
logSchema.index({ level: 1, timestamp: -1 });
logSchema.index({ service: 1, timestamp: -1 });
logSchema.index({ message: 'text' });

const Log = mongoose.model('Log', logSchema);

export default Log;