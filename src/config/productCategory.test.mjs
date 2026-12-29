import assert from 'node:assert/strict'
import { getCategories, getSubcategories } from './businessClassification.js'
import { isOwnedProduct } from '../utils/productCategory.js'

const retailCategories = getCategories('retail')
assert.ok(retailCategories.length > 0)
assert.ok(getSubcategories('retail', 'Apparel & Clothing Retail').includes("Men's Clothing Boutiques"))

assert.equal(isOwnedProduct({ merchantId: 'merchant-a' }, { _id: 'merchant-a' }), true)
assert.equal(isOwnedProduct({ merchantId: 'merchant-a' }, { _id: 'merchant-b' }), false)
assert.equal(isOwnedProduct({}, { _id: 'merchant-a' }), false)

console.log('product category tests passed')
