import { useState, useEffect } from 'react';
import GlassCard from './components/GlassCard';
import FlatButton from './components/FlatButton';
import AssetManager from './components/AssetManager';
import { assetService, subAssetService } from './services/api';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [assets, setAssets] = useState([]);
  const [loadingStats, setLoadingStats] = useState(true);

  // Calculate stats from assets
  const totalAssets = assets.length;
  const totalValue = assets.reduce((sum, asset) => sum + (parseFloat(asset.price) || 0), 0).toFixed(2);
  const activeWarranties = assets.filter(asset =>
    asset.warranty &&
    asset.warranty.expirationDate &&
    new Date(asset.warranty.expirationDate) > new Date()
  ).length;

  // Calculate sub-assets/components count
  const [subAssets, setSubAssets] = useState([]);
  const [totalComponents, setTotalComponents] = useState(0);

  useEffect(() => {
    if (activeTab === 'dashboard') {
      const fetchData = async () => {
        try {
          const [assetsData, subAssetsData] = await Promise.all([
            assetService.getAll(),
            subAssetService.getAll()
          ]);

          setAssets(assetsData);
          setSubAssets(subAssetsData);
          setTotalComponents(subAssetsData.length);
        } catch (error) {
          console.error('Error fetching dashboard data:', error);
          setAssets([]);
          setSubAssets([]);
          setTotalComponents(0);
        } finally {
          setLoadingStats(false);
        }
      };

      fetchData();
    }
  }, [activeTab]);

  // Remove the duplicate useEffect for fetching assets only

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'assets', label: 'Assets' }
  ];

  return (
    <div className="min-h-screen w-full p-4 transition-colors duration-300">
      <div className="container mx-auto">
        {/* Navigation Bar */}
        <GlassCard className="p-4 mb-6">
          <div className="flex justify-between items-center">
            <h1
              className="text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity"
              onClick={() => setActiveTab('dashboard')}
            >
              DumbAssets
            </h1>
            <div className="flex space-x-4">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`transition-colors px-3 py-1 rounded-lg ${activeTab === tab.id ? 'font-bold bg-white/30' : 'hover:bg-white/30'}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>
        {/* Stats Cards - Only show on dashboard */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Total Assets</h3>
              <p className="text-3xl font-bold">{totalAssets}</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Total Value</h3>
              <p className="text-3xl font-bold">${totalValue}</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Active Warranties</h3>
              <p className="text-3xl font-bold">{activeWarranties}</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Components</h3>
              <p className="text-3xl font-bold">{totalComponents}</p>
            </GlassCard>
          </div>
        )}

        {/* Main Content Area */}
        <GlassCard className="p-6">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
              <p className="mb-6">Manage your assets efficiently with our intuitive glass morphism interface.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <GlassCard className="p-4">
                  <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
                  <ul className="space-y-2">
                    {assets.slice(0, 4).map((asset, index) => (
                      <li key={index} className="flex items-center">
                        <span className={`w-2 h-2 rounded-full mr-2 ${index % 3 === 0 ? 'bg-green-500' : index % 3 === 1 ? 'bg-red-500' : 'bg-yellow-500'}`}></span>
                        <span>+ {asset.name} added to inventory</span>
                      </li>
                    ))}
                    {assets.length === 0 && (
                      <li className="text-gray-500 italic">No recent activity</li>
                    )}
                  </ul>
                </GlassCard>

                <GlassCard className="p-4">
                  <h3 className="text-lg font-semibold mb-3">Upcoming Events</h3>
                  <ul className="space-y-2">
                    {assets
                      .filter(asset =>
                        asset.warranty &&
                        asset.warranty.expirationDate &&
                        new Date(asset.warranty.expirationDate) > new Date() &&
                        new Date(asset.warranty.expirationDate) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // Within 30 days
                      )
                      .slice(0, 4)
                      .map((asset, index) => {
                        const daysLeft = Math.ceil((new Date(asset.warranty.expirationDate) - new Date()) / (1000 * 60 * 60 * 24));
                        let colorClass = 'bg-green-500';
                        if (daysLeft <= 7) colorClass = 'bg-red-500';
                        else if (daysLeft <= 14) colorClass = 'bg-yellow-500';

                        return (
                          <li key={asset.id} className="flex items-center">
                            <span className={`w-2 h-2 rounded-full mr-2 ${colorClass}`}></span>
                            <span>Warranty expiring: {asset.name} ({daysLeft} day{daysLeft !== 1 ? 's' : ''})</span>
                          </li>
                        );
                      })}
                    {assets.filter(asset =>
                      asset.warranty &&
                      asset.warranty.expirationDate &&
                      new Date(asset.warranty.expirationDate) > new Date() &&
                      new Date(asset.warranty.expirationDate) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                    ).length === 0 && (
                      <li className="text-gray-500 italic">No upcoming warranty expirations</li>
                    )}
                  </ul>
                </GlassCard>
              </div>
            </div>
          )}

          {activeTab === 'assets' && <AssetManager />}
        </GlassCard>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>Secure Asset Tracking System</p>
        </div>
      </div>
    </div>
  );
}

export default App;
