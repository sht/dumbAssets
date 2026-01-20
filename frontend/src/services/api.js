// API service for connecting to the DumbAssets backend
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000';

// Generic API request function
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
};

// Asset-related API functions
export const assetService = {
  // Get all assets
  getAll: () => apiRequest('/api/assets'),
  
  // Get a single asset by ID
  getById: (id) => apiRequest(`/api/assets/${id}`),
  
  // Create a new asset
  create: (assetData) => apiRequest('/api/asset', {
    method: 'POST',
    body: JSON.stringify(assetData),
  }),
  
  // Update an existing asset
  update: (id, assetData) => apiRequest(`/api/assets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(assetData),
  }),
  
  // Delete an asset
  delete: (id) => apiRequest(`/api/asset/${id}`, {
    method: 'DELETE',
  }),
};

// Sub-asset/component-related API functions
export const subAssetService = {
  // Get all sub-assets
  getAll: () => apiRequest('/api/subassets'),
  
  // Get a single sub-asset by ID
  getById: (id) => apiRequest(`/api/subassets/${id}`),
  
  // Create a new sub-asset
  create: (subAssetData) => apiRequest('/api/subasset', {
    method: 'POST',
    body: JSON.stringify(subAssetData),
  }),
  
  // Update an existing sub-asset
  update: (id, subAssetData) => apiRequest(`/api/subassets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(subAssetData),
  }),
  
  // Delete a sub-asset
  delete: (id) => apiRequest(`/api/subasset/${id}`, {
    method: 'DELETE',
  }),
};

// File upload functions
export const fileService = {
  // Upload image
  uploadImage: (files) => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('photo', files[i]);
    }
    
    return fetch(`${API_BASE_URL}/api/upload/image`, {
      method: 'POST',
      body: formData,
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },

  // Upload receipt
  uploadReceipt: (files) => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('receipt', files[i]);
    }
    
    return fetch(`${API_BASE_URL}/api/upload/receipt`, {
      method: 'POST',
      body: formData,
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },

  // Upload manual
  uploadManual: (files) => {
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('manual', files[i]);
    }
    
    return fetch(`${API_BASE_URL}/api/upload/manual`, {
      method: 'POST',
      body: formData,
    }).then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    });
  },

  // Delete a file
  deleteFile: (filePath) => apiRequest('/api/delete-file', {
    method: 'POST',
    body: JSON.stringify({ path: filePath }),
  }),
};

// Settings API functions
export const settingsService = {
  // Get all settings
  getAll: () => apiRequest('/api/settings'),
  
  // Save settings
  save: (settings) => apiRequest('/api/settings', {
    method: 'POST',
    body: JSON.stringify(settings),
  }),
};

// Notification test function
export const notificationService = {
  test: (notificationSettings) => apiRequest('/api/notification-test', {
    method: 'POST',
    body: JSON.stringify(notificationSettings),
  }),
};

export default {
  assetService,
  subAssetService,
  fileService,
  settingsService,
  notificationService,
};