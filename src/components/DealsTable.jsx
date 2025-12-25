/* ============================================
   DealsTable Component (Sales Activity Table)
   ============================================ */

import React, { useState, memo, useCallback } from 'react';
import { salesTeamData } from '../data/dashboardData';

const DealsTable = memo(() => {
  const [expandedRow, setExpandedRow] = useState(2); // Mikasa row expanded by default

  // Format currency - memoized
  const formatCurrency = useCallback((value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  }, []);

  // Toggle row expansion - memoized
  const toggleRow = useCallback((id) => {
    setExpandedRow(prev => prev === id ? null : id);
  }, []);

  return (
    <div className="card sales-table-card">
      <table className="sales-table">
        <thead>
          <tr>
            <th style={{ width: '120px' }}></th>
            <th style={{ width: '60px', textAlign: 'center' }}>SALES</th>
            <th style={{ width: '90px', textAlign: 'right' }}>REVENUE</th>
            <th style={{ width: '60px', textAlign: 'center' }}>LEADS</th>
            <th style={{ width: '50px', textAlign: 'center' }}>KPI</th>
          </tr>
        </thead>
        <tbody>
          {salesTeamData.map((person) => (
            <React.Fragment key={person.id}>
              <tr>
                <td>
                  <div className="sales-user-cell">
                    <div 
                      className="avatar-placeholder"
                      style={{ 
                        background: person.color,
                        width: '32px',
                        height: '32px',
                        fontSize: '11px'
                      }}
                    >
                      {person.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="sales-user-name">{person.name}</span>
                  </div>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`sales-badge ${person.id === 2 ? 'success' : 'dark'}`}>
                    {person.sales}
                  </span>
                </td>
                <td style={{ fontWeight: 500, textAlign: 'right' }}>{formatCurrency(person.revenue)}</td>
                <td style={{ textAlign: 'center' }}>{person.leads}</td>
                <td style={{ textAlign: 'center' }}>{person.kpi}</td>
              </tr>
              {/* Expanded row - Show achievement badges for Mikasa */}
              {expandedRow === person.id && person.hasBadge && (
                <tr>
                  <td colSpan="5" style={{ padding: '0 16px 12px 56px', borderBottom: '1px solid var(--color-border-light)' }}>
                    <div className="achievement-badges">
                      <span className="achievement-badge">Top sales 🔥</span>
                      <span className="achievement-badge">Sales streak 🔥</span>
                      <span className="achievement-badge">Top review ⭐</span>
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
});

DealsTable.displayName = 'DealsTable';

export default DealsTable;
