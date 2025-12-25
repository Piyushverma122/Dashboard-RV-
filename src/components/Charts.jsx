/* ============================================
   Charts Component
   ============================================ */

import React, { useState, memo, useMemo, useCallback } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { FaDribbble } from 'react-icons/fa';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { platformValueData } from '../data/dashboardData';

const Charts = memo(() => {
  const [activeTab, setActiveTab] = useState('Revenue');
  const tabs = useMemo(() => ['Revenue', 'Leads', 'W/L'], []);

  // Tab change handler
  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  // Bar chart data with actual values - memoized
  const barChartData = useMemo(() => [
    { month: 'Jul', value: 2500, active: false },
    { month: 'Aug', value: 6901, active: false },
    { month: 'Sep', value: 7800, active: false },
    { month: 'Oct', value: 11035, active: true },
    { month: 'Nov', value: 9288, active: false },
  ], []);

  // User avatars for bottom of chart - memoized
  const userAvatars = useMemo(() => [
    { color: '#667eea', initials: 'AA' },
    { color: '#f093fb', initials: 'EY' },
    { color: '#e84a5f', initials: 'MA' },
    { color: '#1a1a1a', initials: 'C' },
    { color: '#9a9a9a', initials: '?' }
  ], []);

  return (
    <div className="charts-section">
      {/* Platform Value Card (Dark) */}
      <div className="card platform-value-card">
        <div className="chart-header">
          <div className="chart-title" style={{ color: 'white' }}>
            <FaDribbble style={{ color: '#ea4c89', fontSize: '16px' }} />
            <span style={{ marginLeft: '6px' }}>Platform value</span>
            <span className="platform-selector" style={{ marginLeft: '8px', fontWeight: 400 }}>
              Dribbble
              <FiChevronDown style={{ fontSize: '12px', marginLeft: '4px' }} />
            </span>
          </div>
          <div className="chart-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`chart-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => handleTabChange(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="chart-container" style={{ position: 'relative', height: '220px' }}>
          {/* Stats overlay */}
          <div className="platform-value-stats">
            <div className="platform-value-label">Revenue</div>
            <div className="platform-value-amount">${platformValueData.stats.revenue.toLocaleString()}</div>
            <div className="platform-value-sub" style={{ marginTop: '16px' }}>
              <div className="platform-value-label">Leads</div>
              <div style={{ fontSize: '13px', color: 'white', fontWeight: 500 }}>{platformValueData.stats.leads}</div>
            </div>
            <div className="platform-value-sub" style={{ marginTop: '8px' }}>
              <div className="platform-value-label">Win/lose</div>
              <div style={{ fontSize: '13px', color: 'white', fontWeight: 500 }}>{platformValueData.stats.winLoss}</div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={barChartData} margin={{ top: 20, right: 10, left: 90, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }}
                dy={10}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false}
                tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)},000`}
                domain={[0, 16000]}
                ticks={[4000, 7500, 11000, 16000]}
                width={0}
              />
              <Tooltip 
                contentStyle={{ 
                  background: '#1a1a1a', 
                  border: '1px solid rgba(255,255,255,0.1)', 
                  borderRadius: '8px',
                  color: 'white',
                  fontSize: '12px'
                }}
                formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']}
                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              />
              <Bar 
                dataKey="value" 
                radius={[6, 6, 0, 0]}
                barSize={45}
              >
                {barChartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.active ? '#e84a5f' : '#3a3a3a'} 
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* User avatars below chart */}
          <div style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '8px',
            paddingRight: '15px',
            marginTop: '-25px',
            position: 'relative',
            zIndex: 10
          }}>
            {userAvatars.map((user, idx) => (
              <div 
                key={idx}
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: user.color,
                  border: '2px solid #1e1e1e',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '8px',
                  color: 'white',
                  fontWeight: 600
                }}
              >
                {user.initials}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
});

Charts.displayName = 'Charts';

export default Charts;
