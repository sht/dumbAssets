import { useState, useEffect } from 'react';
import GlassCard from '../components/GlassCard';
import FlatButton from '../components/FlatButton';
import GlassInput from '../components/GlassInput';
import { assetService, subAssetService } from '../services/api';

const AssetManager = () => {
  const [assets, setAssets] = useState([]);
  const [subAssets, setSubAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingAsset, setEditingAsset] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showSubAssetForm, setShowSubAssetForm] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState(null);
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
  const [subAssetForm, setSubAssetForm] = useState({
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
    parentId: ''
  });

  useEffect(() => {
    fetchAssets();
    fetchSubAssets();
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

  const fetchSubAssets = async () => {
    try {
      const data = await subAssetService.getAll();
      setSubAssets(data);
    } catch (error) {
      console.error('Error fetching sub-assets:', error);
    }
  };

  const handleSubAssetChange = (e) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setSubAssetForm(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setSubAssetForm(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleAddSubAsset = (asset) => {
    setSelectedAsset(asset);
    setSubAssetForm({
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
      parentId: asset.id
    });
    setShowSubAssetForm(true);
  };

  const handleSubAssetSubmit = async (e) => {
    e.preventDefault();
    try {
      if (subAssetForm.id) {
        // Update existing sub-asset
        await subAssetService.update(subAssetForm.id, subAssetForm);
      } else {
        // Create new sub-asset
        await subAssetService.create(subAssetForm);
      }
      fetchSubAssets(); // Refresh sub-assets
      setShowSubAssetForm(false);
      setSubAssetForm({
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
        parentId: ''
      });
    } catch (error) {
      console.error('Error saving sub-asset:', error);
    }
  };

  const handleEditSubAsset = (subAsset) => {
    setSubAssetForm({
      name: subAsset.name || '',
      manufacturer: subAsset.manufacturer || '',
      modelNumber: subAsset.modelNumber || '',
      serialNumber: subAsset.serialNumber || '',
      purchaseDate: subAsset.purchaseDate || '',
      price: subAsset.price || '',
      description: subAsset.description || '',
      warranty: {
        scope: subAsset.warranty?.scope || '',
        expirationDate: subAsset.warranty?.expirationDate || ''
      },
      parentId: subAsset.parentId || ''
    });
    setSelectedAsset(assets.find(asset => asset.id === subAsset.parentId));
    setShowSubAssetForm(true);
  };

  const handleDeleteSubAsset = async (id) => {
    if (window.confirm('Are you sure you want to delete this component?')) {
      try {
        await subAssetService.delete(id);
        fetchSubAssets(); // Refresh sub-assets
      } catch (error) {
        console.error('Error deleting sub-asset:', error);
      }
    }
  };

  const cancelSubAssetForm = () => {
    setShowSubAssetForm(false);
    setSubAssetForm({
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
      parentId: ''
    });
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
              variant="accent"
              onClick={() => {
                setEditingAsset(null);
                resetForm();
                setShowForm(true);
              }}
            >
              + Add New Asset
            </FlatButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {assets.map(asset => {
              // Get sub-assets that belong to this asset
              const assetSubAssets = subAssets.filter(subAsset => subAsset.parentId === asset.id);

              return (
                <GlassCard key={asset.id} className="p-4">
                  <h3 className="text-lg font-semibold">{asset.name}</h3>
                  <p>{asset.manufacturer} - {asset.modelNumber}</p>
                  <p className="text-sm mt-2">Serial: {asset.serialNumber}</p>
                  <p className="text-sm">Purchased: {asset.purchaseDate}</p>
                  <p className="text-sm">Price: ${asset.price}</p>

                  {/* Sub-assets section */}
                  {assetSubAssets.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-white/30">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-md font-medium">Components ({assetSubAssets.length})</h4>
                        <FlatButton
                          variant="secondary"
                          onClick={() => handleAddSubAsset(asset)}
                          className="text-xs"
                        >
                          + Add
                        </FlatButton>
                      </div>
                      <div className="space-y-2">
                        {assetSubAssets.map(subAsset => (
                          <div key={subAsset.id} className="text-xs p-2 bg-white/10 rounded">
                            <div className="flex justify-between">
                              <span>{subAsset.name}</span>
                              <div className="flex space-x-1">
                                <FlatButton
                                  variant="primary"
                                  onClick={() => handleEditSubAsset(subAsset)}
                                  className="text-xs p-1"
                                >
                                  Edit
                                </FlatButton>
                                <FlatButton
                                  variant="danger"
                                  onClick={() => handleDeleteSubAsset(subAsset.id)}
                                  className="text-xs p-1"
                                >
                                  Del
                                </FlatButton>
                              </div>
                            </div>
                            {subAsset.modelNumber && <div>Model: {subAsset.modelNumber}</div>}
                            {subAsset.serialNumber && <div>Serial: {subAsset.serialNumber}</div>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Add sub-asset button if no sub-assets exist */}
                  {assetSubAssets.length === 0 && (
                    <div className="mt-4 pt-4 border-t border-white/30">
                      <FlatButton
                        variant="secondary"
                        onClick={() => handleAddSubAsset(asset)}
                        className="text-xs"
                      >
                        + Add Component
                      </FlatButton>
                    </div>
                  )}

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
                </GlassCard>
              );
            })}
          </div>
        </>
      ) : (
        <GlassCard className="p-6">
          <h2 className="text-2xl font-bold mb-6">
            {editingAsset ? 'Edit Asset' : 'Add New Asset'}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <label className="block mb-2 text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                placeholder="Enter asset description..."
                value={formData.description}
                onChange={handleInputChange}
                className="w-full p-3 rounded-lg bg-white/50 text-gray-800 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
              <FlatButton
                variant="primary"
                type="submit"
              >
                {editingAsset ? 'Update Asset' : 'Create Asset'}
              </FlatButton>

              <FlatButton
                variant="secondary"
                type="button"
                onClick={resetForm}
              >
                Cancel
              </FlatButton>
            </div>
          </form>
        </GlassCard>
      )}

      {/* Sub-Asset Form */}
      {showSubAssetForm && (
        <GlassCard className="p-6 mt-6">
          <h2 className="text-2xl font-bold mb-6">
            {subAssetForm.id ? 'Edit Component' : `Add Component to ${selectedAsset?.name}`}
          </h2>

          <form onSubmit={handleSubAssetSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassInput
                label="Component Name *"
                name="name"
                value={subAssetForm.name}
                onChange={handleSubAssetChange}
                required
              />

              <GlassInput
                label="Manufacturer"
                name="manufacturer"
                value={subAssetForm.manufacturer}
                onChange={handleSubAssetChange}
              />

              <GlassInput
                label="Model Number"
                name="modelNumber"
                value={subAssetForm.modelNumber}
                onChange={handleSubAssetChange}
              />

              <GlassInput
                label="Serial Number"
                name="serialNumber"
                value={subAssetForm.serialNumber}
                onChange={handleSubAssetChange}
              />

              <GlassInput
                label="Purchase Date"
                name="purchaseDate"
                type="date"
                value={subAssetForm.purchaseDate}
                onChange={handleSubAssetChange}
              />

              <GlassInput
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                value={subAssetForm.price}
                onChange={handleSubAssetChange}
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-medium text-gray-700">Description</label>
              <textarea
                name="description"
                placeholder="Enter component description..."
                value={subAssetForm.description}
                onChange={handleSubAssetChange}
                className="w-full p-3 rounded-lg bg-white/50 text-gray-800 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="4"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GlassInput
                label="Warranty Scope"
                name="warranty.scope"
                value={subAssetForm.warranty.scope}
                onChange={handleSubAssetChange}
              />

              <GlassInput
                label="Warranty Expiration"
                name="warranty.expirationDate"
                type="date"
                value={subAssetForm.warranty.expirationDate}
                onChange={handleSubAssetChange}
              />
            </div>

            <div className="flex space-x-4 pt-4">
              <FlatButton
                variant="primary"
                type="submit"
              >
                {subAssetForm.id ? 'Update Component' : 'Add Component'}
              </FlatButton>

              <FlatButton
                variant="secondary"
                type="button"
                onClick={cancelSubAssetForm}
              >
                Cancel
              </FlatButton>
            </div>
          </form>
        </GlassCard>
      )}
    </div>
  );
};

export default AssetManager;