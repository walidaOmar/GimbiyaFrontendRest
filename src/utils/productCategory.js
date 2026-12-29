import {
  getClassificationByBusinessType,
  getClassificationByMarketTier,
} from '../config/businessClassification.js'

export function getVerifiedMerchantClassification(user) {
  const businessType = user?.commerceSegment || user?.businessType
    || user?.store?.commerceSegment || user?.store?.businessType
  const marketTier = user?.marketTier || user?.store?.marketTier
  if (businessType) return getClassificationByBusinessType(businessType)
  if (marketTier) return getClassificationByMarketTier(marketTier)
  return null
}


export function isOwnedProduct(product, user) {
  if (!product || !user?._id) return false
  const owner = product.merchantId || product.ownerId || product.sellerId
  if (!owner) return false
  const ownerId = typeof owner === 'object' ? owner._id : owner
  return String(ownerId) === String(user._id)
}
