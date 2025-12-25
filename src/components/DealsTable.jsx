/* ============================================
   DealsTable Component (Sales Activity Table)
   ============================================ */

import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { salesTeamData } from '../data/dashboardData';

const DealsTable = () => {
  const [expandedRow, setExpandedRow] = useState(2); // Mikasa row expanded by default

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  // Toggle row expansion
  const toggleRow = (id) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  return (
    <div className="card sales-table-card">
      <table className="sales-table">
        <thead>
          <tr>
            <th style={{ width: '140px' }}></th>
            <th style={{ width: '60px' }}>Sales</th>
            <th style={{ width: '90px' }}>Revenue</th>
            <th style={{ width: '60px' }}>Leads</th>
            <th style={{ width: '50px' }}>KPI</th>
            <th style={{ width: '100px' }}>W/L</th>
            <th style={{ width: '40px' }}></th>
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
                <td>
                  <span className={`sales-badge ${person.id === 2 ? 'success' : 'dark'}`}>
                    {person.sales}
                  </span>
                </td>
                <td style={{ fontWeight: 500 }}>{formatCurrency(person.revenue)}</td>
                <td>{person.leads}</td>
                <td>{person.kpi}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{person.winLoss}</span>
                    <span style={{ 
                      padding: '2px 8px',
                      background: person.id === 2 ? 'var(--color-primary)' : 'var(--color-text-primary)',
                      color: 'white',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 600
                    }}>
                      {person.wValue}
                    </span>
                    <span style={{ 
                      padding: '2px 8px',
                      background: 'transparent',
                      border: '1px solid var(--color-border)',
                      color: 'var(--color-text-secondary)',
                      borderRadius: '12px',
                      fontSize: '11px'
                    }}>
                      {person.lValue}
                    </span>
                  </div>
                </td>
                <td>
                  <button 
                    className={`expand-btn ${expandedRow === person.id ? 'expanded' : ''}`}
                    onClick={() => toggleRow(person.id)}
                  >
                    {expandedRow === person.id ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </td>
              </tr>
              {/* Expanded row - Show achievement badges for Mikasa */}
              {expandedRow === person.id && person.id === 2 && (
                <tr>
                  <td colSpan="7" style={{ padding: '0 16px 12px 56px', borderBottom: '1px solid var(--color-border-light)' }}>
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
};

export default DealsTable;
