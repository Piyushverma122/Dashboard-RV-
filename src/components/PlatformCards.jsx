/* ============================================
   PlatformCards Component
   ============================================ */

import React, { memo, useMemo, useCallback } from 'react';
import { FiFilter, FiChevronDown } from 'react-icons/fi';
import { BsBarChartLine } from 'react-icons/bs';
import { FaDribbble, FaInstagram, FaBehance, FaGoogle } from 'react-icons/fa';
import { platformStats, referrerData } from '../data/dashboardData';

const PlatformCards = memo(() => {
  // Format currency - memoized
  const formatCurrency = useCallback((value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }, []);

  // Get platform icon
  const getPlatformIcon = (iconName) => {
    switch (iconName) {
      case 'dribbble':
        return <FaDribbble />;
      case 'instagram':
        return <FaInstagram />;
      case 'behance':
        return <FaBehance />;
      case 'google':
        return <FaGoogle />;
      default:
        return null;
    }
  };

  // Get icon class based on platform
  const getIconClass = (iconName) => {
    switch (iconName) {
      case 'dribbble':
        return 'dribbble';
      case 'instagram':
        return 'instagram';
      case 'behance':
        return 'behance';
      case 'google':
        return 'google';
      default:
        return '';
    }
  };

  // Bar heights for referrer chart - memoized
  const barHeights = useMemo(() => [90, 80, 65, 75], []);

  return (
    <div className="platforms-section">
      {/* Platform List Card */}
      <div className="card platform-list-card">
        <div className="platform-card-header">
          <div className="filter-dropdown">
            <BsBarChartLine style={{ fontSize: '14px' }} />
            <span>Filters</span>
            <FiChevronDown style={{ fontSize: '12px' }} />
          </div>
        </div>

        {platformStats.map((platform) => (
          <div key={platform.id} className="platform-item">
            <div className={`platform-icon ${getIconClass(platform.icon)}`}>
              {getPlatformIcon(platform.icon)}
            </div>
            <div className="platform-info">
              <span className="platform-name">{platform.name}</span>
            </div>
            <span className="platform-value">{formatCurrency(platform.value)}</span>
            <span className="platform-percent">{platform.percent}%</span>
          </div>
        ))}
      </div>

      {/* Referrer Category Chart Card */}
      <div className="card referrer-chart-card">
        <div className="platform-card-header">
          <div className="filter-dropdown">
            <BsBarChartLine style={{ fontSize: '14px' }} />
            <span>Filters</span>
            <FiChevronDown style={{ fontSize: '12px' }} />
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '20px', height: '130px', padding: '16px 0' }}>
          {referrerData.map((item, index) => (
            <div key={item.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div 
                style={{ 
                  width: '48px',
                  height: `${barHeights[index]}px`,
                  background: '#e8e5e0',
                  borderRadius: '10px 10px 0 0'
                }}
              ></div>
              <div 
                className={`platform-icon ${getIconClass(item.icon)}`}
                style={{ 
                  marginTop: '10px',
                  width: '28px',
                  height: '28px',
                  fontSize: '13px',
                  borderRadius: '6px'
                }}
              >
                {getPlatformIcon(item.icon)}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Deals amount</div>
          <div style={{ 
            fontSize: '12px', 
            color: 'var(--color-text-tertiary)', 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '4px',
            marginTop: '2px'
          }}>
            by referrer category
            <FiChevronDown style={{ fontSize: '10px' }} />
          </div>
        </div>
      </div>
    </div>
  );
});

PlatformCards.displayName = 'PlatformCards';

export default PlatformCards;
