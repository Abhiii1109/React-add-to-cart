const CART_KEY = 'cart';

const getCart = () => {
  const cart = localStorage.getItem(CART_KEY);
  return cart ? JSON.parse(cart) : [];
};

const saveCart = (cart) => {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
};

export const addToCart = (product) => {
  let cart = getCart();
  const exists = cart.find(item => item.id === product.id);
  
  if (!exists) {
    cart.push(product);
    saveCart(cart);
  }
};

export const removeFromCart = (id) => {
  let cart = getCart();
  cart = cart.filter(item => item.id !== id);
  saveCart(cart);
};

export const clearCart = () => {
  localStorage.removeItem(CART_KEY);
};

export const updateCartItem = (id, updatedItem) => {
  let cart = getCart();
  const itemIndex = cart.findIndex(item => item.id === id);
  
  if (itemIndex !== -1) {
    cart[itemIndex] = { ...cart[itemIndex], ...updatedItem };
    saveCart(cart);
  }
};

export { getCart, saveCart };
