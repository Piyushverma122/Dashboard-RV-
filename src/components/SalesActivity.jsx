/* ============================================
   SalesActivity Component
   ============================================ */

import React, { memo } from 'react';
import DealsTable from './DealsTable';
import { workWithPlatformsData, salesDynamicData } from '../data/dashboardData';
import { FaDribbble, FaInstagram, FaGoogle } from 'react-icons/fa';
import { FiMoreHorizontal, FiArrowUpRight, FiTrendingUp } from 'react-icons/fi';

const SalesActivity = memo(() => {
  // Get platform icon
  const getPlatformIcon = (name) => {
    switch (name.toLowerCase()) {
      case 'dribbble':
        return <FaDribbble />;
      case 'instagram':
        return <FaInstagram />;
      case 'google':
        return <FaGoogle />;
      default:
        return <FiMoreHorizontal />;
    }
  };

  return (
    <div className="sales-activity-wrapper">
      {/* Sales Table */}
      <DealsTable />

      {/* Work with Platforms Card */}
      <div className="card work-platforms-card">
        {/* Trending Badge */}
        <div className="trending-badge">
          <span className="trending-icon"><FiTrendingUp /></span>
          <span className="trending-rank">3</span>
          <span className="trending-value">${salesDynamicData.ranking.value.toLocaleString()}</span>
        </div>

        <div className="work-platforms-header">
          <span className="work-platforms-title">Work with platforms</span>
        </div>

        {/* Platforms Grid */}
        <div className="platforms-grid">
          {workWithPlatformsData.platforms.map((platform, index) => (
            <div key={index} className="platform-stat-item">
              <span className={`platform-stat-icon ${platform.name.toLowerCase()}`}>
                {getPlatformIcon(platform.name)}
              </span>
              <span className="platform-stat-name">{platform.name}</span>
              <div className="platform-stat-values">
                <span className="platform-stat-percent">{platform.percent}%</span>
                <span className="platform-stat-amount">${platform.value.toLocaleString()}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Total Stats */}
        <div className="work-platforms-total">
          <span className="total-percent">{workWithPlatformsData.total.percent}%</span>
          <span className="total-value">${workWithPlatformsData.total.value.toLocaleString()}</span>
        </div>

        {/* Sales Dynamic Section */}
        <div className="sales-dynamic-section">
          <div className="sales-dynamic-header">
            <span className="sales-dynamic-title">Sales dynamic</span>
            <FiArrowUpRight className="sales-dynamic-arrow" />
          </div>
          <div className="sales-dynamic-weeks">
            {salesDynamicData.weeks.map((week, index) => (
              <span key={index} className="week-label">{week}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

SalesActivity.displayName = 'SalesActivity';

export default SalesActivity;
