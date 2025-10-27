import React from 'react';

const statusColors = {
  Active: 'bg-green-500',
  Planning: 'bg-yellow-500',
  Completed: 'bg-blue-500',
  Cancelled: 'bg-red-500',
};

const statusBgColors = {
  Active: 'bg-green-50 border-green-200',
  Planning: 'bg-yellow-50 border-yellow-200',
  Completed: 'bg-blue-50 border-blue-200',
  Cancelled: 'bg-red-50 border-red-200',
};

const platformColors = {
  Instagram: 'bg-pink-500',
  Facebook: 'bg-blue-600',
  TikTok: 'bg-gray-900',
  Email: 'bg-orange-500',
  'Local Radio': 'bg-amber-700',
};

const CampaignCard = ({ campaign }) => {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className={`rounded-xl border-2 shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${statusBgColors[campaign.status]}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-autumn-600 to-autumn-700 p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-white mb-1">
              {campaign.campaignName}
            </h3>
            <p className="text-autumn-100 text-sm font-medium">
              🍺 {campaign.beerFeatured}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold text-white ${statusColors[campaign.status]}`}>
              <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
              {campaign.status}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4">
        {/* Budget */}
        <div className="flex items-center justify-between p-3 bg-white rounded-lg shadow-sm">
          <span className="text-gray-600 font-medium">Budget</span>
          <span className="text-2xl font-bold text-autumn-700">
            ${campaign.budget.toLocaleString()}
          </span>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">Start Date</p>
            <p className="text-sm font-semibold text-gray-800">{formatDate(campaign.startDate)}</p>
          </div>
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">End Date</p>
            <p className="text-sm font-semibold text-gray-800">{formatDate(campaign.endDate)}</p>
          </div>
        </div>

        {/* Platforms */}
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Platforms</p>
          <div className="flex flex-wrap gap-2">
            {campaign.platform.map((platform, index) => (
              <span
                key={index}
                className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${platformColors[platform]} shadow-sm`}
              >
                {platform}
              </span>
            ))}
          </div>
        </div>

        {/* ROI */}
        {campaign.roiPercentage !== undefined && (
          <div className="p-3 bg-white rounded-lg shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 font-medium">ROI</span>
              <span className={`text-lg font-bold ${campaign.roiPercentage > 0 ? 'text-green-600' : 'text-gray-400'}`}>
                {campaign.roiPercentage > 0 ? `+${campaign.roiPercentage}%` : 'Pending'}
              </span>
            </div>
          </div>
        )}

        {/* Description */}
        {campaign.description && (
          <div className="pt-3 border-t border-gray-200">
            <p className="text-sm text-gray-700 leading-relaxed">
              {campaign.description}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampaignCard;

