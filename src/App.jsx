import { useState, useMemo } from 'react';
import CampaignCard from './components/CampaignCard';
import FilterBar from './components/FilterBar';
import BudgetSummary from './components/BudgetSummary';
import { campaigns } from './data/campaigns';

function App() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [platformFilter, setPlatformFilter] = useState('All');

  // Get all unique platforms
  const availablePlatforms = useMemo(() => {
    const platforms = new Set();
    campaigns.forEach(campaign => {
      campaign.platform.forEach(p => platforms.add(p));
    });
    return Array.from(platforms).sort();
  }, []);

  // Filter campaigns
  const filteredCampaigns = useMemo(() => {
    return campaigns.filter(campaign => {
      const statusMatch = statusFilter === 'All' || campaign.status === statusFilter;
      const platformMatch = platformFilter === 'All' || campaign.platform.includes(platformFilter);
      return statusMatch && platformMatch;
    });
  }, [statusFilter, platformFilter]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-autumn-50 via-brewery-50 to-stout-50">
      {/* Background Pattern */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>

      {/* Header */}
      <header className="relative bg-gradient-to-r from-stout-900 via-stout-800 to-brewery-900 text-white shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <span className="text-6xl mr-4">🍺</span>
              <h1 className="text-5xl md:text-6xl font-black text-shadow">
                Legacy Ale Works
              </h1>
            </div>
            <p className="text-xl md:text-2xl text-autumn-200 font-semibold mb-2">
              October Fest 2025 Marketing Campaigns
            </p>
            <div className="flex items-center justify-center gap-4 text-autumn-100">
              <span className="flex items-center gap-2">
                <span className="text-2xl">🍂</span>
                <span>Fall Season</span>
              </span>
              <span className="text-2xl">•</span>
              <span className="flex items-center gap-2">
                <span className="text-2xl">🎉</span>
                <span>October Fest</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Budget Summary */}
        <BudgetSummary campaigns={filteredCampaigns} />

        {/* Filters */}
        <FilterBar
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          platformFilter={platformFilter}
          setPlatformFilter={setPlatformFilter}
          availablePlatforms={availablePlatforms}
        />

        {/* Campaign Stats */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800">
            Campaigns{' '}
            <span className="text-autumn-600">
              ({filteredCampaigns.length})
            </span>
          </h2>
          {(statusFilter !== 'All' || platformFilter !== 'All') && (
            <button
              onClick={() => {
                setStatusFilter('All');
                setPlatformFilter('All');
              }}
              className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium text-sm transition-colors duration-200"
            >
              Clear Filters
            </button>
          )}
        </div>

        {/* Campaign Grid */}
        {filteredCampaigns.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredCampaigns.map((campaign) => (
              <CampaignCard key={campaign._id} campaign={campaign} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md">
            <span className="text-6xl mb-4 block">🔍</span>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">
              No campaigns found
            </h3>
            <p className="text-gray-500">
              Try adjusting your filters to see more campaigns
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="relative bg-stout-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-autumn-200 mb-2">
              Legacy Ale Works - Crafting Excellence Since 2010
            </p>
            <p className="text-sm text-stout-400">
              🍺 Brewery • 🌾 Craft Beer • 🎨 Marketing Dashboard
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

