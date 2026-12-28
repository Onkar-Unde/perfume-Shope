const productData = [
  ["Royal Oud", "A luxurious woody oud fragrance with warm amber notes.", 2499,
    "https://images.unsplash.com/photo-1682932006997-91aa688fb5c8?auto=format&fit=crop&w=600&q=80"],

  ["Midnight Rose", "An elegant floral fragrance with rose and musk notes.", 1899,
    "https://images.unsplash.com/photo-1774682060959-efe13b7a12b9?auto=format&fit=crop&w=600&q=80"],

  ["Ocean Breeze", "A refreshing aquatic fragrance inspired by ocean waves.", 1299,
    "https://images.unsplash.com/photo-1629133741808-f221ffad3cd8?auto=format&fit=crop&w=600&q=80"],

  ["Black Panther", "A bold masculine fragrance with leather and spicy notes.", 2199,
    "https://images.unsplash.com/photo-1635796353041-9215878d903e?auto=format&fit=crop&w=600&q=80"],

  ["Vanilla Dreams", "A sweet gourmand fragrance with creamy vanilla notes.", 1599,
    "https://images.unsplash.com/photo-1714218723982-95803a4b23d1?auto=format&fit=crop&w=600&q=80"],

  ["Aqua Fresh", "A light citrus fragrance for everyday freshness.", 999,
    "https://images.unsplash.com/photo-1682932006997-91aa688fb5c8?auto=format&fit=crop&w=600&q=80"],

  ["Golden Amber", "A warm amber fragrance with rich oriental undertones.", 2799,
    "https://images.unsplash.com/photo-1635796353041-9215878d903e?auto=format&fit=crop&w=600&q=80"],

  ["Rose Elegance", "A sophisticated rose perfume with soft powdery notes.", 1799,
    "https://images.unsplash.com/photo-1774682060959-efe13b7a12b9?auto=format&fit=crop&w=600&q=80"]
];

const products = productData.map(([name, description, price, image]) => ({
  name,
  description,
  price,
  images: [image],
  sizes: ["30ml", "50ml", "100ml"]
}));

export default products;