import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const savedOutfitSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Outfit name is required'],
      trim: true,
      maxlength: [80, 'Outfit name cannot exceed 80 characters'],
    },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: [true, 'Product reference is required'],
    },
    selectedSize: {
      type: String,
      trim: true,
      default: 'M',
    },
    selectedColour: {
      type: String,
      trim: true,
      default: 'Default',
    },
    modelUrl: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { _id: true, timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters'],
      maxlength: [60, 'Name cannot exceed 60 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address'],
    },
    passwordHash: {
      type: String,
      required: [true, 'Password is required'],
      select: false, // Never return passwordHash by default
    },
    role: {
      type: String,
      enum: ['customer', 'admin'],
      default: 'customer',
    },
    preferences: {
      reducedMotion: {
        type: Boolean,
        default: false,
      },
      preferredCategory: {
        type: String,
        enum: ['Women', 'Men', 'Kids', 'Accessories', 'All'],
        default: 'All',
      },
      defaultSize: {
        type: String,
        trim: true,
        default: 'M',
      },
    },
    savedOutfits: [savedOutfitSchema],
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// Index for fast email lookups
userSchema.index({ email: 1 }, { unique: true });

/**
 * Compares a plain-text candidate password with the stored bcrypt hash.
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

/**
 * Returns a safe public representation of the user (excluding passwordHash).
 */
userSchema.methods.toSafeObject = function () {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    role: this.role,
    preferences: this.preferences,
    savedOutfits: this.savedOutfits,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

export const User = mongoose.model('User', userSchema);
