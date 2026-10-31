const productImageMap = {
  "iphone 15 pro 128gb": "/images/products/iphone-15-pro.webp",
  "samsung galaxy s24": "/images/products/samsung-galaxy-s24.webp",
  "macbook air m2": "/images/products/macbook-air-m2.webp",
  "nike air jordan": "/images/products/nike-air-jordan.webp",
  "sony wh-1000xm5": "/images/products/sony-wh1000xm5.webp",
  "gaming mouse rgb": "/images/products/gaming-mouse.webp",
  "gaming mouse pro": "/images/products/gaming-mouse.webp",
  "smartwatch sport": "/images/products/smartwatch-sport.webp",
  "smartwatch series 9": "/images/products/apple-watch-series-9.webp",
  "wireless earbuds pro": "/images/products/airpods-pro.webp",
  "headphone wireless": "/images/products/sony-wh1000xm5.webp",
  "wireless headphones": "/images/products/sony-wh1000xm5.webp",
  "sneakers casual": "/images/products/nike-air-jordan.webp",
  "sneakers sport": "/images/products/sneakers-sport.webp",
  "playstation 5": "/images/products/playstation-5-controller.webp",
  "gaming keyboard mechanical": "/images/products/mechanical-keyboard.webp",
};

export function getProductImage(name, fallback) {
  const key = String(name || "").trim().toLowerCase();
  return fallback || productImageMap[key] || "/images/products/placeholder.webp";
}
