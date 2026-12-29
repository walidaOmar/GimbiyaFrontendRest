import { Button, Input, Modal, Select } from '../ui/index.jsx'
import { getSubcategories } from '../../config/businessClassification.js'

export default function ProductEditModal({
  editDetails,
  setEditDetails,
  sector,
  categoryOptions,
  isOwner,
  updateDetails,
  onError,
}) {
  if (!editDetails) return null

  const submit = (event) => {
    event.preventDefault()
    if (!isOwner(editDetails.product)) return onError('You cannot edit another merchant’s product')
    if (editDetails.name.trim().length < 3) return onError('Product name must be at least 3 characters')

    updateDetails.mutate({
      product: editDetails.product,
      body: {
        name: editDetails.name.trim(),
        descriptionText: editDetails.descriptionText,
        imageUrls: editDetails.imageUrls.split('\n').map((url) => url.trim()).filter(Boolean),
        categorySlug: editDetails.categorySlug,
        subcategory: editDetails.subcategory,
        unit: editDetails.unit.trim() || 'piece',
      },
    })
  }

  return (
    <Modal open onClose={() => setEditDetails(null)} title={`Edit: ${editDetails.product.name}`} size="lg">
      <form className="space-y-4" onSubmit={submit}>
        <div className="grid md:grid-cols-2 gap-4">
          <Input label="Product name *" value={editDetails.name} onChange={(event) => setEditDetails({ ...editDetails, name: event.target.value })} />
          <Input label="Unit *" value={editDetails.unit} onChange={(event) => setEditDetails({ ...editDetails, unit: event.target.value })} />
        </div>
        <div>
          <label className="input-label">Description</label>
          <textarea className="input resize-none w-full" rows={3} value={editDetails.descriptionText} onChange={(event) => setEditDetails({ ...editDetails, descriptionText: event.target.value })} />
        </div>
        <div>
          <label className="input-label">Photo links — one per line</label>
          <textarea className="input resize-none w-full" rows={3} value={editDetails.imageUrls} onChange={(event) => setEditDetails({ ...editDetails, imageUrls: event.target.value })} />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <Select label="Category *" value={editDetails.categorySlug} onChange={(event) => setEditDetails({
            ...editDetails,
            categorySlug: event.target.value,
            subcategory: getSubcategories(sector, event.target.value)[0] || '',
          })} options={categoryOptions} />
          <Select label="Subcategory *" value={editDetails.subcategory} onChange={(event) => setEditDetails({ ...editDetails, subcategory: event.target.value })}
            options={getSubcategories(sector, editDetails.categorySlug).map((item) => ({ value: item, label: item }))} />
        </div>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="secondary" onClick={() => setEditDetails(null)}>Cancel</Button>
          <Button type="submit" loading={updateDetails.isPending}>Save changes</Button>
        </div>
      </form>
    </Modal>
  )
}
