import assert from 'node:assert/strict'
import { createProductRequestBody, updateProductRequestBody } from './productRequestBodies.js'

const createBody = createProductRequestBody({
  name: '  Test item  ',
  descriptionText: 'Description',
  baseNaira: '12.50',
  stock: '4',
  categorySlug: 'food',
  subcategory: 'Grains',
  buildingFloor: 'LEVEL_1',
  unit: 'bag',
  minimumOrderQuantity: '2',
  imageUrl: ' https://example.test/item.jpg ',
  bulkMinQty: '3',
  bulkNaira: '10',
})

assert.equal(createBody.category, 'food')
assert.equal('categorySlug' in createBody, false)
assert.equal(createBody.subcategory, 'Grains')

const updateBody = updateProductRequestBody({
  name: '  Updated item  ',
  descriptionText: 'Updated description',
  imageUrls: ' https://example.test/one.jpg \n\nhttps://example.test/two.jpg ',
  categorySlug: 'home-goods',
  subcategory: 'Decor',
  unit: 'piece',
})

assert.equal(updateBody.category, 'home-goods')
assert.equal('categorySlug' in updateBody, false)
assert.equal(updateBody.subcategory, 'Decor')

console.log('product request body tests passed')
