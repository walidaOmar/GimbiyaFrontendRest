const toKobo = (naira) => Math.round(Number(naira) * 100)

export function createProductRequestBody(form) {
  return {
    name: form.name.trim(),
    descriptionText: form.descriptionText,
    basePriceKobo: toKobo(form.baseNaira),
    initialStock: Number(form.stock),
    category: form.categorySlug,
    subcategory: form.subcategory,
    buildingFloor: form.buildingFloor,
    unit: form.unit || 'piece',
    minimumOrderQuantity: Number(form.minimumOrderQuantity) || 1,
    imageUrls: form.imageUrl ? [form.imageUrl.trim()] : [],
    bulkPricingTiers: Number(form.bulkMinQty) > 1 && Number(form.bulkNaira) > 0
      ? [{ minQty: Number(form.bulkMinQty), priceKobo: toKobo(form.bulkNaira) }]
      : [],
  }
}

export function updateProductRequestBody(editDetails) {
  return {
    name: editDetails.name.trim(),
    descriptionText: editDetails.descriptionText,
    imageUrls: editDetails.imageUrls.split('\n').map((url) => url.trim()).filter(Boolean),
    category: editDetails.categorySlug,
    subcategory: editDetails.subcategory,
    unit: editDetails.unit.trim() || 'piece',
  }
}
