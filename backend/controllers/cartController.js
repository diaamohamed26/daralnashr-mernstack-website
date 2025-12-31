import Cart from "../models/Cart.js";

// GET user cart
export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id }).populate("items.book");

  if (!cart) {
    return res.json({ items: [], totalPrice: 0 });
  }

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + item.book.price * item.quantity,
    0
  );

  res.json({ items: cart.items, totalPrice });
};

// ADD to cart
export const addToCart = async (req, res) => {
  const { bookId } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

  const itemIndex = cart.items.findIndex(
    (i) => i.book.toString() === bookId
  );

  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += 1;
  } else {
    cart.items.push({ book: bookId });
  }

  await cart.save();
  res.json(cart);
};

// REMOVE item
export const removeFromCart = async (req, res) => {
  const cart = await Cart.findOne({ user: req.user.id });
  cart.items = cart.items.filter(
    (i) => i._id.toString() !== req.params.itemId
  );
  await cart.save();
  res.json(cart);
};

// CLEAR cart
export const clearCart = async (req, res) => {
  await Cart.findOneAndUpdate(
    { user: req.user.id },
    { items: [] }
  );
  res.json({ message: "Cart cleared" });
};
