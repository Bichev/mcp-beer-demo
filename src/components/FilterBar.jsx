import React from 'react';

const FilterBar = ({ 
  statusFilter, 
  setStatusFilter, 
  platformFilter, 
  setPlatformFilter,
  availablePlatforms 
}) => {
  const statuses = ['All', 'Active', 'Planning', 'Completed', 'Cancelled'];

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mb-8 border-2 border-autumn-200">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Filter by Status
          </label>
          <div className="flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  statusFilter === status
                    ? 'bg-autumn-600 text-white shadow-md transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Platform Filter */}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Filter by Platform
          </label>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setPlatformFilter('All')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                platformFilter === 'All'
                  ? 'bg-autumn-600 text-white shadow-md transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All
            </button>
            {availablePlatforms.map((platform) => (
              <button
                key={platform}
                onClick={() => setPlatformFilter(platform)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                  platformFilter === platform
                    ? 'bg-autumn-600 text-white shadow-md transform scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;

