import { Wishlist } from '../models/Wishlist.js';
import { Product } from '../models/Product.js';

/**
 * GET /api/wishlist
 * Returns the signed-in user's saved wishlist products.
 */
export const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({ userId: req.user._id }).populate(
      'products',
      'name price images category isActive stock'
    );

    return res.status(200).json({
      success: true,
      products: wishlist ? wishlist.products : [],
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/wishlist
 * Adds a product to the signed-in user's wishlist.
 */
export const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'productId is required.',
      });
    }

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId: req.user._id },
      { $addToSet: { products: productId } },
      { upsert: true, new: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Added to wishlist.',
      products: wishlist.products,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/wishlist/:productId
 * Removes a product from the signed-in user's wishlist.
 */
export const removeFromWishlist = async (req, res, next) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOneAndUpdate(
      { userId: req.user._id },
      { $pull: { products: productId } },
      { new: true }
    );

    return res.status(200).json({
      success: true,
      message: 'Removed from wishlist.',
      products: wishlist ? wishlist.products : [],
    });
  } catch (error) {
    next(error);
  }
};
