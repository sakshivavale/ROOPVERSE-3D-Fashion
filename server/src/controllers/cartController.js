import { Cart } from '../models/Cart.js';
import { Product } from '../models/Product.js';

/**
 * GET /api/cart
 * Returns the signed-in user's cart with server-calculated line totals and subtotal.
 */
export const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: req.user._id }).populate(
      'items.productId',
      'name price images stock isActive'
    );

    if (!cart) {
      return res.status(200).json({
        success: true,
        items: [],
        subtotal: 0,
      });
    }

    let subtotal = 0;
    const items = cart.items.map((item) => {
      const product = item.productId;
      const unitPrice = product ? product.price : 0;
      const lineTotal = unitPrice * item.quantity;
      subtotal += lineTotal;

      return {
        id: item._id,
        productId: product?._id || item.productId,
        name: product?.name || 'Unavailable Product',
        image: product?.images?.[0] || '',
        size: item.size,
        colour: item.colour,
        quantity: item.quantity,
        unitPrice,
        lineTotal,
      };
    });

    return res.status(200).json({
      success: true,
      items,
      subtotal,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/cart/items
 * Adds an item to the signed-in user's cart after verifying product and stock.
 */
export const addToCart = async (req, res, next) => {
  try {
    const { productId, size, colour, quantity = 1 } = req.body;

    if (!productId || !size || !colour) {
      return res.status(400).json({
        success: false,
        message: 'productId, size, and colour are required.',
      });
    }

    const qty = Number(quantity);
    if (!Number.isInteger(qty) || qty < 1) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a positive integer.',
      });
    }

    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Product not found or unavailable.',
      });
    }

    if (product.stock < qty) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock for the requested quantity.',
      });
    }

    let cart = await Cart.findOne({ userId: req.user._id });
    if (!cart) {
      cart = new Cart({ userId: req.user._id, items: [] });
    }

    const existingIndex = cart.items.findIndex(
      (item) =>
        item.productId.toString() === productId &&
        item.size === size &&
        item.colour === colour
    );

    if (existingIndex > -1) {
      cart.items[existingIndex].quantity += qty;
    } else {
      cart.items.push({ productId, size, colour, quantity: qty });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: 'Item added to cart.',
      itemCount: cart.items.reduce((sum, i) => sum + i.quantity, 0),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/cart/items/:itemId
 * Removes an item from the signed-in user's cart.
 */
export const removeFromCart = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const cart = await Cart.findOne({ userId: req.user._id });

    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found.',
      });
    }

    const initialLength = cart.items.length;
    cart.items = cart.items.filter((item) => item._id.toString() !== itemId);

    if (cart.items.length === initialLength) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found.',
      });
    }

    await cart.save();

    return res.status(200).json({
      success: true,
      message: 'Item removed from cart.',
    });
  } catch (error) {
    next(error);
  }
};
