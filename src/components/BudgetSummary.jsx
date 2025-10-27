import React from 'react';

const BudgetSummary = ({ campaigns }) => {
  const totalBudget = campaigns.reduce((sum, campaign) => sum + campaign.budget, 0);
  const activeBudget = campaigns
    .filter(c => c.status === 'Active')
    .reduce((sum, campaign) => sum + campaign.budget, 0);
  const planningBudget = campaigns
    .filter(c => c.status === 'Planning')
    .reduce((sum, campaign) => sum + campaign.budget, 0);
  const averageBudget = campaigns.length > 0 ? totalBudget / campaigns.length : 0;

  return (
    <div className="bg-gradient-to-r from-autumn-600 via-autumn-700 to-autumn-800 rounded-2xl shadow-2xl p-8 mb-8 text-white">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Budget */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20 transition-all duration-300 hover:bg-opacity-20 hover:scale-105">
          <div className="flex items-center justify-between mb-2">
            <p className="text-autumn-100 text-sm font-medium uppercase tracking-wide">
              Total Budget
            </p>
            <span className="text-2xl">💰</span>
          </div>
          <p className="text-4xl font-bold mb-1">
            ${totalBudget.toLocaleString()}
          </p>
          <p className="text-autumn-200 text-sm">
            {campaigns.length} campaigns
          </p>
        </div>

        {/* Active Budget */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20 transition-all duration-300 hover:bg-opacity-20 hover:scale-105">
          <div className="flex items-center justify-between mb-2">
            <p className="text-autumn-100 text-sm font-medium uppercase tracking-wide">
              Active Budget
            </p>
            <span className="text-2xl">🚀</span>
          </div>
          <p className="text-4xl font-bold mb-1">
            ${activeBudget.toLocaleString()}
          </p>
          <p className="text-autumn-200 text-sm">
            {campaigns.filter(c => c.status === 'Active').length} active
          </p>
        </div>

        {/* Planning Budget */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20 transition-all duration-300 hover:bg-opacity-20 hover:scale-105">
          <div className="flex items-center justify-between mb-2">
            <p className="text-autumn-100 text-sm font-medium uppercase tracking-wide">
              Planning Budget
            </p>
            <span className="text-2xl">📋</span>
          </div>
          <p className="text-4xl font-bold mb-1">
            ${planningBudget.toLocaleString()}
          </p>
          <p className="text-autumn-200 text-sm">
            {campaigns.filter(c => c.status === 'Planning').length} in planning
          </p>
        </div>

        {/* Average Budget */}
        <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-xl p-6 border border-white border-opacity-20 transition-all duration-300 hover:bg-opacity-20 hover:scale-105">
          <div className="flex items-center justify-between mb-2">
            <p className="text-autumn-100 text-sm font-medium uppercase tracking-wide">
              Avg. Budget
            </p>
            <span className="text-2xl">📊</span>
          </div>
          <p className="text-4xl font-bold mb-1">
            ${averageBudget.toLocaleString()}
          </p>
          <p className="text-autumn-200 text-sm">
            per campaign
          </p>
        </div>
      </div>
    </div>
  );
};

export default BudgetSummary;

