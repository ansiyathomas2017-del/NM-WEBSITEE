const skinPriceMap = {
  1: { mrp: 699, price: 304 },
  2: { mrp: 749, price: 329 },
  3: { mrp: 799, price: 349 },
  4: { mrp: 749, price: 319 },
  5: { mrp: 899, price: 379 },
  6: { mrp: 849, price: 359 },
  7: { mrp: 699, price: 299 },
  8: { mrp: 799, price: 339 },
  9: { mrp: 749, price: 325 },
  10: { mrp: 699, price: 289 },
  11: { mrp: 749, price: 315 },
  12: { mrp: 799, price: 335 },
  13: { mrp: 699, price: 295 },
  14: { mrp: 849, price: 365 },
  15: { mrp: 899, price: 399 },
  16: { mrp: 799, price: 345 },
  17: { mrp: 849, price: 369 },
  18: { mrp: 899, price: 389 },
  19: { mrp: 799, price: 349 },
  20: { mrp: 749, price: 329 },
  21: { mrp: 849, price: 359 },
  22: { mrp: 899, price: 409 },
  23: { mrp: 949, price: 449 },
  24: { mrp: 899, price: 399 },
  25: { mrp: 799, price: 349 }
};

export function getSkinPricing(id) {
  return skinPriceMap[Number(id)] || { mrp: 699, price: 304 };
}
