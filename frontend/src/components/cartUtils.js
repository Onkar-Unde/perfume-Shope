export function addToCart(product) {
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    cart = [];
  }

  // Uses the first size; pass product.size if the user picked one
  const size = product.size || product.sizes?.[0] || "Free Size";
  const existing = cart.find((item) => item.id === product._id && item.size === size);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product._id,
      name: product.name,
      price: Number(product.price) || 0,
      image: product.images?.[0] || "",
      size,
      quantity: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}