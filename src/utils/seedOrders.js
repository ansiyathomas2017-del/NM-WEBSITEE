const createCartItem = ({
  id,
  title,
  img,
  price,
  quantity = 1,
  brand = "Apple",
  model = "iPhone 15 Pro",
  finish = "Matte",
  type = "skin",
}) => ({
  cartKey: `${id}-${type}-${brand.replace(/\s+/g, "")}-${model.replace(/\s+/g, "")}-standard-${finish.replace(/\s+/g, "")}`,
  product: {
    id,
    title,
    price: `₹${price.toLocaleString("en-IN")}`,
    img,
    priceNumber: price,
  },
  price,
  quantity,
  options: {
    brand,
    model,
    coverage: "standard",
    type,
    packSize: "",
    finish,
  },
});

export const DUMMY_ORDERS = [
  {
    orderId: "DO-90210",
    placedAt: "2026-06-05T10:30:00.000Z",
    status: "Shipped",
    total: 1499,
    paymentMethod: "card",
    shippingAddress: {
      name: "Test User",
      city: "Mumbai",
      state: "Maharashtra",
      country: "India",
    },
    items: [
      createCartItem({
        id: 3,
        title: "Galaxy Edge Skin",
        img: "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1493.jpg",
        price: 1499,
        brand: "Samsung",
        model: "Galaxy S24 Ultra",
        finish: "Matte",
      }),
    ],
  },
  {
    orderId: "DO-88421",
    placedAt: "2026-05-18T14:15:00.000Z",
    status: "Delivered",
    total: 2499,
    paymentMethod: "upi",
    shippingAddress: {
      name: "Test User",
      city: "Bengaluru",
      state: "Karnataka",
      country: "India",
    },
    items: [
      createCartItem({
        id: 4,
        title: "The Roar Skin",
        img: "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-1520.jpg",
        price: 2499,
        brand: "Apple",
        model: "MacBook Pro 16",
        finish: "Embossed",
      }),
    ],
  },
  {
    orderId: "DO-91503",
    placedAt: "2026-06-20T09:00:00.000Z",
    status: "Placed",
    total: 999,
    paymentMethod: "cod",
    shippingAddress: {
      name: "Test User",
      city: "Delhi",
      state: "Delhi",
      country: "India",
    },
    items: [
      createCartItem({
        id: 11,
        title: "Be Kind Skin",
        img: "https://nm-mobiles-project.s3.ap-southeast-1.amazonaws.com/NE-2115.jpg",
        price: 999,
        brand: "Google",
        model: "Pixel 8 Pro",
        finish: "Matte",
      }),
    ],
  },
];

export function getSeedOrders() {
  return DUMMY_ORDERS.map((order) => ({ ...order, items: order.items.map((item) => ({ ...item })) }));
}
