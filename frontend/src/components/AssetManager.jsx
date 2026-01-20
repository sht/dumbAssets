import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import GlassButton from '../components/GlassButton';
import GlassInput from '../components/GlassInput';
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
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {!showForm ? (
        <>
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-white">Asset Manager</h2>
            <GlassButton 
              variant="primary" 
              onClick={() => {
                setEditingAsset(null);
                resetForm();
                setShowForm(true);
              }}
            >
              Add New Asset
            </GlassButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map(asset => (
              <GlassCard key={asset.id} className="p-4">
                <h3 className="text-lg font-semibold text-white">{asset.name}</h3>
                <p className="text-gray-200">{asset.manufacturer} - {asset.modelNumber}</p>
                <p className="text-gray-300 text-sm mt-2">Serial: {asset.serialNumber}</p>
                <p className="text-gray-300 text-sm">Purchased: {asset.purchaseDate}</p>
                <p className="text-gray-300 text-sm">Price: ${asset.price}</p>
                
                <div className="mt-4 flex space-x-2">
                  <GlassButton 
                    variant="primary" 
                    onClick={() => handleEdit(asset)}
                    className="text-xs"
                  >
                    Edit
                  </GlassButton>
                  <GlassButton 
                    variant="danger" 
                    onClick={() => handleDelete(asset.id)}
                    className="text-xs"
                  >
                    Delete
                  </GlassButton>
                </div>
              </GlassCard>
            ))}
          </div>
        </>
      ) : (
        <GlassCard className="p-6">
          <h2 className="text-2xl font-bold text-white mb-6">
            {editingAsset ? 'Edit Asset' : 'Add New Asset'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassInput
                label="Asset Name *"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              
              <GlassInput
                label="Manufacturer"
                name="manufacturer"
                value={formData.manufacturer}
                onChange={handleInputChange}
              />
              
              <GlassInput
                label="Model Number"
                name="modelNumber"
                value={formData.modelNumber}
                onChange={handleInputChange}
              />
              
              <GlassInput
                label="Serial Number"
                name="serialNumber"
                value={formData.serialNumber}
                onChange={handleInputChange}
              />
              
              <GlassInput
                label="Purchase Date"
                name="purchaseDate"
                type="date"
                value={formData.purchaseDate}
                onChange={handleInputChange}
              />
              
              <GlassInput
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={handleInputChange}
              />
            </div>
            
            <div>
              <label className="block text-white mb-2">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-300"
                rows="3"
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassInput
                label="Warranty Scope"
                name="warranty.scope"
                value={formData.warranty.scope}
                onChange={handleInputChange}
              />
              
              <GlassInput
                label="Warranty Expiration"
                name="warranty.expirationDate"
                type="date"
                value={formData.warranty.expirationDate}
                onChange={handleInputChange}
              />
            </div>
            
            <div className="flex space-x-4 pt-4">
              <GlassButton 
                variant="primary" 
                type="submit"
              >
                {editingAsset ? 'Update Asset' : 'Create Asset'}
              </GlassButton>
              
              <GlassButton 
                variant="danger" 
                type="button"
                onClick={resetForm}
              >
                Cancel
              </GlassButton>
            </div>
          </form>
        </GlassCard>
      )}
    </div>
  );
};

export default AssetManager;