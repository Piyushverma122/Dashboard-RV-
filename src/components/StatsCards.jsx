/* ============================================
   StatsCards Component
   ============================================ */

import React from 'react';
import { FiChevronDown, FiStar, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { HiBriefcase } from 'react-icons/hi';
import { 
  revenueData, 
  statsCards, 
  salesPeopleProgress 
} from '../data/dashboardData';

const StatsCards = () => {
  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  };

  // Format number with commas
  const formatNumber = (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  };

  return (
    <div className="stats-section">
      {/* Top Stats Row */}
      <div className="stats-row">
        {/* Revenue Card */}
        <div className="card revenue-card">
          <span className="revenue-label">Revenue</span>
          <div className="revenue-value">
            <span className="revenue-amount">
              ${formatNumber(Math.floor(revenueData.total))}
              <span className="revenue-cents">.{(revenueData.total % 1).toFixed(2).substring(2)}</span>
            </span>
            <span className="revenue-badge positive">
              <FiTrendingUp style={{ fontSize: '10px' }} /> {revenueData.percentChange}%
            </span>
            <span className="revenue-badge highlight">
              ${formatNumber(revenueData.absoluteChange)}
            </span>
          </div>
          <div className="revenue-comparison">
            vs prev. {formatCurrency(revenueData.previousPeriod.amount)} {revenueData.previousPeriod.startDate} - {revenueData.previousPeriod.endDate}
            <FiChevronDown style={{ marginLeft: '4px' }} />
          </div>
        </div>

        {/* Top Sales Card */}
        <div className="card mini-stat-card">
          <span className="mini-stat-label">Top sales</span>
          <span className="mini-stat-value">{statsCards.topSales.value}</span>
          <div className="mini-stat-sub">
            <div 
              className="avatar-placeholder" 
              style={{ 
                width: '18px', 
                height: '18px', 
                fontSize: '9px',
                background: '#e84a5f' 
              }}
            >
              M
            </div>
            <span style={{ marginLeft: '4px' }}>{statsCards.topSales.user}</span>
          </div>
        </div>

        {/* Best Deal Card */}
        <div className="card mini-stat-card best-deal-card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span className="mini-stat-label">Best deal</span>
            <FiStar style={{ color: 'var(--color-text-tertiary)', cursor: 'pointer', fontSize: '14px' }} />
          </div>
          <span className="mini-stat-value">${formatNumber(statsCards.bestDeal.value)}</span>
          <div className="mini-stat-sub">
            <div 
              className="avatar-placeholder" 
              style={{ 
                width: '18px', 
                height: '18px', 
                fontSize: '9px',
                background: '#a855f7' 
              }}
            >
              R
            </div>
            <span style={{ marginLeft: '4px', color: 'var(--color-text-tertiary)' }}>{statsCards.bestDeal.company}</span>
          </div>
        </div>

        {/* Deals Card - Dark */}
        <div className="card mini-stat-card" style={{ background: '#1e1e1e', color: 'white', minWidth: '90px' }}>
          <span className="mini-stat-label" style={{ color: 'rgba(255,255,255,0.5)' }}>Deals</span>
          <span className="mini-stat-value">{statsCards.deals.value}</span>
          <div className="mini-stat-sub" style={{ color: 'rgba(255,255,255,0.4)' }}>
            <HiBriefcase style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '4px' }}>{statsCards.deals.value}</span>
          </div>
        </div>

        {/* Value Card - Primary (Red) */}
        <div className="card mini-stat-card" style={{ background: 'var(--color-primary)', color: 'white', minWidth: '90px' }}>
          <span className="mini-stat-label" style={{ color: 'rgba(255,255,255,0.8)' }}>Value</span>
          <span className="mini-stat-value">{statsCards.valueCard.value}</span>
          <div className="mini-stat-sub" style={{ color: 'rgba(255,255,255,0.8)' }}>
            <FiTrendingUp style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '2px' }}>{statsCards.valueCard.trend}%</span>
          </div>
        </div>

        {/* Win Rate Card */}
        <div className="card mini-stat-card" style={{ minWidth: '90px' }}>
          <span className="mini-stat-label">Win rate</span>
          <span className="mini-stat-value" style={{ color: 'var(--color-text-tertiary)' }}>—</span>
          <div className="mini-stat-sub negative">
            <FiTrendingDown style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '2px' }}>{statsCards.winRate.trend}%</span>
          </div>
        </div>
      </div>

      {/* Progress Rows */}
      <div className="card" style={{ padding: 'var(--space-lg)' }}>
        {salesPeopleProgress.map((person, index) => (
          <div key={person.id} className="progress-row">
            <div 
              className="progress-avatar" 
              style={{ background: person.color }}
            >
              {person.initials || person.name.split(' ').map(n => n[0]).join('')}
            </div>
            <span className="progress-amount">${formatNumber(person.amount)}</span>
            <div className="progress-bar-container">
              <div 
                className="progress-bar" 
                style={{ width: `${person.percent}%` }}
              ></div>
            </div>
            <span className="progress-percent">{person.percent}%</span>
            {index === salesPeopleProgress.length - 1 && (
              <button className="details-btn">Details</button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCards;
