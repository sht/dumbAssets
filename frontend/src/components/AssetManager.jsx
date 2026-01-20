import { useState, useEffect } from 'react';
import FlatCard from '../components/FlatCard';
import FlatButton from '../components/FlatButton';
import FlatInput from '../components/FlatInput';
import { assetService } from '../services/api';

const AssetManager = () => {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAsset, setEditingAsset] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    manufacturer: '',
    modelNumber: '',
    serialNumber: '',
    purchaseDate: '',
    price: '',
    description: '',
    warranty: {
      scope: '',
      expirationDate: ''
    },
    tags: []
  });

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const data = await assetService.getAll();
      setAssets(data);
    } catch (error) {
      console.error('Error fetching assets:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingAsset) {
        await assetService.update(editingAsset.id, formData);
      } else {
        await assetService.create(formData);
      }
      fetchAssets();
      resetForm();
    } catch (error) {
      console.error('Error saving asset:', error);
    }
  };

  const handleEdit = (asset) => {
    setEditingAsset(asset);
    setFormData({
      name: asset.name || '',
      manufacturer: asset.manufacturer || '',
      modelNumber: asset.modelNumber || '',
      serialNumber: asset.serialNumber || '',
      purchaseDate: asset.purchaseDate || '',
      price: asset.price || '',
      description: asset.description || '',
      warranty: {
        scope: asset.warranty?.scope || '',
        expirationDate: asset.warranty?.expirationDate || ''
      },
      tags: asset.tags || []
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this asset?')) {
      try {
        await assetService.delete(id);
        fetchAssets();
      } catch (error) {
        console.error('Error deleting asset:', error);
      }
    }
  };

  const resetForm = () => {
    setEditingAsset(null);
    setFormData({
      name: '',
      manufacturer: '',
      modelNumber: '',
      serialNumber: '',
      purchaseDate: '',
      price: '',
      description: '',
      warranty: {
        scope: '',
        expirationDate: ''
      },
      tags: []
    });
    setShowForm(false);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!showForm ? (
        <>
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Asset Manager</h2>
            <FlatButton
              variant="primary"
              onClick={() => {
                setEditingAsset(null);
                resetForm();
                setShowForm(true);
              }}
            >
              Add New Asset
            </FlatButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map(asset => (
              <FlatCard key={asset.id} className="p-4">
                <h3 className="text-lg font-semibold">{asset.name}</h3>
                <p>{asset.manufacturer} - {asset.modelNumber}</p>
                <p className="text-sm mt-2">Serial: {asset.serialNumber}</p>
                <p className="text-sm">Purchased: {asset.purchaseDate}</p>
                <p className="text-sm">Price: ${asset.price}</p>

                <div className="mt-4 flex space-x-2">
                  <FlatButton
                    variant="primary"
                    onClick={() => handleEdit(asset)}
                    className="text-xs"
                  >
                    Edit
                  </FlatButton>
                  <FlatButton
                    variant="danger"
                    onClick={() => handleDelete(asset.id)}
                    className="text-xs"
                  >
                    Delete
                  </FlatButton>
                </div>
              </FlatCard>
            ))}
          </div>
        </>
      ) : (
        <FlatCard className="p-6">
          <h2 className="text-2xl font-bold mb-6">
            {editingAsset ? 'Edit Asset' : 'Add New Asset'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FlatInput
                label="Asset Name *"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />

              <FlatInput
                label="Manufacturer"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleInputChange}
              />

              <FlatInput
                label="Model Number"
                name="modelNumber"
                value={formData.modelNumber}
                onChange={handleInputChange}
              />

              <FlatInput
                label="Serial Number"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleInputChange}
              />

              <FlatInput
                label="Purchase Date"
                name="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={handleInputChange}
              />

              <FlatInput
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
              />
            </div>

            <div>
              <label className="block mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FlatInput
                label="Warranty Scope"
                name="warranty.scope"
                value={formData.warranty.scope}
                onChange={handleInputChange}
              />

              <FlatInput
                label="Warranty Expiration"
                name="warranty.expirationDate"
                type="date"
                value={formData.warranty.expirationDate}
                onChange={handleInputChange}
              />
            </div>

            <div className="flex space-x-4 pt-4">
              <FlatButton
                variant="primary"
                type="submit"
              >
                {editingAsset ? 'Update Asset' : 'Create Asset'}
              </FlatButton>

              <FlatButton
                variant="danger"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </FlatButton>
            </div>
          </form>
        </FlatCard>
      )}
    </div>
  );
};

export default AssetManager;