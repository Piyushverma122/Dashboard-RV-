/* ============================================
   SalesActivity Component
   ============================================ */

import React, { memo } from 'react';
import DealsTable from './DealsTable';
import { workWithPlatformsData, salesDynamicData } from '../data/dashboardData';
import {
  LineChart,
  Line,
  ResponsiveContainer,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const SalesActivity = memo(() => {
  return (
    <div className="sales-activity">
      {/* Sales Table */}
      <DealsTable />

      {/* Work with Platforms - Pie Chart */}
      <div className="card pie-chart-card" style={{ marginTop: 'var(--space-lg)' }}>
        <div style={{ marginBottom: 'var(--space-md)' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Work with platforms</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2xl)' }}>
          {/* Pie Chart */}
          <div style={{ position: 'relative', width: '130px', height: '130px', flexShrink: 0 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={workWithPlatformsData.platforms}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  paddingAngle={2}
                  dataKey="percent"
                  strokeWidth={0}
                >
                  {workWithPlatformsData.platforms.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center text */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {workWithPlatformsData.total.percent}%
              </div>
              <div style={{ fontSize: '10px', color: 'var(--color-text-tertiary)' }}>
                ${(workWithPlatformsData.total.value / 1000).toFixed(0)}k
              </div>
            </div>
          </div>

          {/* Legend */}
          <div style={{ flex: 1 }}>
            {workWithPlatformsData.platforms.map((platform, index) => (
              <div key={index} className="pie-legend-item">
                <span className="pie-legend-dot" style={{ background: platform.color }}></span>
                <span className="pie-legend-label">{platform.name}</span>
                <span className="pie-legend-value">{platform.percent}%</span>
                <span className="pie-legend-amount">${platform.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Dynamic - Line Chart */}
      <div className="card sales-dynamic-card">
        <div className="sales-dynamic-header">
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>Sales dynamic</span>
          <div className="sales-dynamic-weeks">
            {salesDynamicData.weeks.slice(0, 8).map((week, index) => (
              <span 
                key={index} 
                className={`week-item ${index === 7 ? 'active' : ''}`}
              >
                {week}
              </span>
            ))}
          </div>
        </div>

        <ResponsiveContainer width="100%" height={70}>
          <LineChart data={salesDynamicData.data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
            <Tooltip 
              contentStyle={{ 
                background: 'white', 
                border: '1px solid #e8e6e3', 
                borderRadius: '8px',
                fontSize: '11px',
                padding: '6px 10px'
              }}
              formatter={(value) => [`$${value.toLocaleString()}`, '']}
              labelStyle={{ display: 'none' }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#e84a5f" 
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: '#e84a5f' }}
            />
          </LineChart>
        </ResponsiveContainer>

        {/* Ranking Card */}
        <div className="ranking-card">
          <span className="ranking-position">{salesDynamicData.ranking.position}</span>
          <span className="ranking-value">${salesDynamicData.ranking.value.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
});

SalesActivity.displayName = 'SalesActivity';

export default SalesActivity;
