/* ============================================
   StatsCards Component
   ============================================ */

import React, { memo, useMemo } from 'react';
import { FiChevronDown, FiStar, FiTrendingUp, FiTrendingDown, FiChevronRight } from 'react-icons/fi';
import { HiBriefcase } from 'react-icons/hi';
import { 
  revenueData, 
  statsCards, 
  salesPeopleProgress 
} from '../data/dashboardData';

const StatsCards = memo(() => {
  // Format currency - memoized
  const formatCurrency = useMemo(() => (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }, []);

  // Format number with commas - memoized
  const formatNumber = useMemo(() => (value) => {
    return new Intl.NumberFormat('en-US').format(value);
  }, []);

  return (
    <div className="stats-section">
      {/* Top Stats Row */}
      <div className="stats-row">
        {/* Revenue Section - No Card */}
        <div className="revenue-section">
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
            <FiChevronRight style={{ marginLeft: 'auto', color: 'var(--color-text-tertiary)', fontSize: '14px' }} />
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
            <FiChevronRight style={{ marginLeft: 'auto', color: 'var(--color-text-tertiary)', fontSize: '14px' }} />
          </div>
        </div>

        {/* Deals Card - Dark */}
        <div className="card mini-stat-card card-dark">
          <span className="mini-stat-label">Deals</span>
          <div className="deals-badge">256</div>
          <div className="mini-stat-sub">
            <HiBriefcase style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '4px' }}>{statsCards.deals.value}</span>
          </div>
        </div>

        {/* Value Card - Primary (Red) */}
        <div className="card mini-stat-card card-accent">
          <span className="mini-stat-label">Value</span>
          <span className="mini-stat-value">{statsCards.valueCard.value}</span>
          <div className="mini-stat-sub">
            <FiTrendingUp style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '2px' }}>{statsCards.valueCard.trend}%</span>
          </div>
        </div>

        {/* Win Rate Card */}
        <div className="card mini-stat-card">
          <span className="mini-stat-label">Win rate</span>
          <span className="mini-stat-value win-rate-value">44%</span>
          <div className="mini-stat-sub negative">
            <FiTrendingUp style={{ fontSize: '12px' }} /> 
            <span style={{ marginLeft: '2px' }}>{statsCards.winRate.trend}%</span>
          </div>
        </div>
      </div>

      {/* Progress Row - Inline */}
      <div className="progress-inline-row">
        {salesPeopleProgress.map((person, index) => {
          const barColors = ['#ef4444', '#ef4444', '#fca5a5', '#f97316'];
          return (
            <div key={person.id} className="progress-inline-item">
              <div 
                className="progress-avatar" 
                style={{ background: person.color }}
              >
                {person.initials}
              </div>
              <span className="progress-amount">${formatNumber(person.amount)}</span>
              <div className="progress-bar-inline">
                <div 
                  className="progress-bar" 
                  style={{ width: `${person.percent}%`, background: barColors[index] }}
                ></div>
              </div>
              <span className="progress-percent">{person.percent}%</span>
            </div>
          );
        })}
        <button className="details-btn">Details</button>
      </div>
    </div>
  );
});

StatsCards.displayName = 'StatsCards';

export default StatsCards;
