/* ============================================
   DealsTable Component (Sales Activity Table)
   ============================================ */

import React, { useState, memo, useCallback } from 'react';
import { FiChevronUp, FiChevronDown } from 'react-icons/fi';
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
            <th></th>
            <th style={{ textAlign: 'center' }}>Sales</th>
            <th style={{ textAlign: 'right' }}>Revenue</th>
            <th style={{ textAlign: 'center' }}>Leads</th>
            <th style={{ textAlign: 'center' }}>KPI</th>
            <th style={{ textAlign: 'center' }}>W/L</th>
            <th style={{ width: '40px' }}></th>
          </tr>
        </thead>
        <tbody>
          {salesTeamData.map((person) => (
            <React.Fragment key={person.id}>
              <tr onClick={() => toggleRow(person.id)} style={{ cursor: 'pointer' }}>
                <td>
                  <div className="sales-user-cell">
                    <div 
                      className="avatar-placeholder"
                      style={{ 
                        background: person.color,
                        width: '36px',
                        height: '36px',
                        fontSize: '12px'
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
                <td style={{ textAlign: 'center' }}>
                  <span className="wl-values">
                    <span className="w-value">{person.wValue || Math.floor(Math.random() * 30 + 10)}</span>
                    <span className="l-value">{person.lValue || Math.floor(Math.random() * 40 + 20)}</span>
                  </span>
                </td>
                <td style={{ textAlign: 'center' }}>
                  <span className={`expand-btn ${expandedRow === person.id ? 'expanded' : ''}`}>
                    {expandedRow === person.id ? <FiChevronUp /> : <FiChevronDown />}
                  </span>
                </td>
              </tr>
              {/* Expanded row - Show achievement badges for Mikasa */}
              {expandedRow === person.id && person.hasBadge && (
                <tr className="expanded-row">
                  <td colSpan="7" style={{ padding: '0 16px 12px 56px' }}>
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
