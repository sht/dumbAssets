import { useState } from 'react';
import GlassCard from './components/GlassCard';
import GlassButton from './components/GlassButton';
import AssetManager from './components/AssetManager';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'assets', label: 'Assets' },
    { id: 'components', label: 'Components' },
    { id: 'settings', label: 'Settings' }
  ];

  return (
    <div className="min-h-screen w-full transition-colors duration-300">
      <div className="container mx-auto px-4 pt-6">
        {/* Navigation Bar */}
        <GlassCard className="p-4 mb-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">DumbAssets</h1>
            <div className="flex space-x-4">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  className={`transition-colors px-3 py-1 rounded-lg ${activeTab === tab.id ? 'font-bold bg-gray-200 dark:bg-gray-700' : 'hover:bg-gray-200 dark:hover:bg-gray-700'}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors px-3 py-1 rounded-lg"
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
            </div>
          </div>
        </GlassCard>
        {/* Stats Cards - Only show on dashboard */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Total Assets</h3>
              <p className="text-3xl font-bold">12</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Total Value</h3>
              <p className="text-3xl font-bold">$12,450.75</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Active Warranties</h3>
              <p className="text-3xl font-bold">8</p>
            </GlassCard>
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold mb-2">Components</h3>
              <p className="text-3xl font-bold">24</p>
            </GlassCard>
          </div>
        )}

        {/* Main Content Area */}
        <GlassCard className="p-6">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Dashboard Overview</h2>
              <p className="mb-6">Manage your assets efficiently with our intuitive minimalist interface.</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <GlassCard className="p-4">
                  <h3 className="text-lg font-semibold mb-3">Recent Activity</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      <span>+ MacBook Pro added to inventory</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      <span>+ iPhone 15 Pro added to inventory</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      <span>- Old monitor removed from inventory</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      <span>Warranty expiring: Samsung TV (2 weeks)</span>
                    </li>
                  </ul>
                </GlassCard>

                <GlassCard className="p-4">
                  <h3 className="text-lg font-semibold mb-3">Upcoming Events</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-red-500 rounded-full mr-2"></span>
                      <span>Warranty expiring: Laptop (3 days)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      <span>Maintenance due: Car (1 week)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-yellow-500 rounded-full mr-2"></span>
                      <span>Warranty expiring: Phone (2 weeks)</span>
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                      <span>New asset alert: Desktop PC (1 month)</span>
                    </li>
                  </ul>
                </GlassCard>
              </div>
            </div>
          )}

          {activeTab === 'assets' && <AssetManager />}

          {activeTab === 'components' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">Component Management</h2>
              <p className="mb-6">Track and manage components of your assets.</p>
              <GlassCard className="p-6">
                <p>Component management functionality coming soon...</p>
              </GlassCard>
            </div>
          )}

          {activeTab === 'settings' && (
            <div>
              <h2 className="text-2xl font-bold mb-6">System Settings</h2>
              <p className="mb-6">Configure your DumbAssets system preferences.</p>
              <GlassCard className="p-6">
                <p>Settings functionality coming soon...</p>
              </GlassCard>
            </div>
          )}
        </GlassCard>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>DumbAssets v1.0.11 • Secure Asset Tracking System</p>
        </div>
      </div>
    </div>
  );
}

export default App;
