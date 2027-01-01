import { User } from '../models/User.js';
import { Cart } from '../models/Cart.js';
import { Wishlist } from '../models/Wishlist.js';

/**
 * GET /api/users/profile
 * Returns the signed-in user's profile and preferences.
 */
export const getProfile = async (req, res) => {
  return res.status(200).json({
    success: true,
    user: req.user.toSafeObject(),
  });
};

/**
 * PATCH /api/users/profile
 * Updates the signed-in user's name and/or preferences.
 */
export const updateProfile = async (req, res, next) => {
  try {
    const { name, preferences } = req.body;
    const updates = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim().length < 2) {
        return res.status(400).json({
          success: false,
          message: 'Name must be at least 2 characters long.',
        });
      }
      updates.name = name.trim();
    }

    if (preferences && typeof preferences === 'object') {
      if (typeof preferences.reducedMotion === 'boolean') {
        updates['preferences.reducedMotion'] = preferences.reducedMotion;
      }
      if (
        preferences.preferredCategory &&
        ['Women', 'Men', 'Kids', 'Accessories', 'All'].includes(
          preferences.preferredCategory
        )
      ) {
        updates['preferences.preferredCategory'] = preferences.preferredCategory;
      }
      if (
        preferences.defaultSize &&
        typeof preferences.defaultSize === 'string'
      ) {
        updates['preferences.defaultSize'] = preferences.defaultSize.trim();
      }
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { $set: updates },
      { new: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully.',
      user: updatedUser.toSafeObject(),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/users/profile
 * Deletes the signed-in user's account and associated cart/wishlist data.
 */
export const deleteAccount = async (req, res, next) => {
  try {
    const userId = req.user._id;

    await Promise.all([
      Cart.deleteOne({ userId }),
      Wishlist.deleteOne({ userId }),
      User.findByIdAndDelete(userId),
    ]);

    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    });

    return res.status(200).json({
      success: true,
      message: 'Account deleted successfully.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/users/outfits
 * Lists the signed-in user's saved 3D outfit previews.
 */
export const getSavedOutfits = async (req, res) => {
  return res.status(200).json({
    success: true,
    savedOutfits: req.user.savedOutfits || [],
  });
};

/**
 * POST /api/users/outfits
 * Saves a 3D outfit preview to the user's account.
 */
export const saveOutfit = async (req, res, next) => {
  try {
    const { name, productId, selectedSize, selectedColour, modelUrl } = req.body;

    if (!name || !productId) {
      return res.status(400).json({
        success: false,
        message: 'Outfit name and productId are required.',
      });
    }

    req.user.savedOutfits.push({
      name: name.trim(),
      productId,
      selectedSize: selectedSize || 'M',
      selectedColour: selectedColour || 'Default',
      modelUrl: modelUrl || '',
    });

    await req.user.save();

    return res.status(201).json({
      success: true,
      message: 'Outfit preview saved.',
      savedOutfits: req.user.savedOutfits,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/users/outfits/:outfitId
 * Removes a saved 3D outfit preview from the user's account.
 */
export const removeSavedOutfit = async (req, res, next) => {
  try {
    const { outfitId } = req.params;
    const initialLength = req.user.savedOutfits.length;

    req.user.savedOutfits = req.user.savedOutfits.filter(
      (outfit) => outfit._id.toString() !== outfitId
    );

    if (req.user.savedOutfits.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: 'Saved outfit not found.',
      });
    }

    await req.user.save();

    return res.status(200).json({
      success: true,
      message: 'Saved outfit removed.',
      savedOutfits: req.user.savedOutfits,
    });
  } catch (error) {
    next(error);
  }
};
