/* ============================================
   Dashboard Page Component
   ============================================ */

import React, { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import Sidebar from '../components/Sidebar';
import TopBar from '../components/TopBar';
import StatsCards from '../components/StatsCards';
import PlatformCards from '../components/PlatformCards';
import Charts from '../components/Charts';
import SalesActivity from '../components/SalesActivity';

const Dashboard = () => {
  const [timeframeActive, setTimeframeActive] = useState(true);

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="dashboard-main">
        {/* Search Bar - Outside Card */}
        <div className="dashboard-search-section">
          <TopBar showSearchOnly={true} />
        </div>

        {/* Large Wrapper Card */}
        <div className="dashboard-wrapper-card">
          {/* Top Bar Content - Users & Actions */}
          <TopBar showContentOnly={true} />

          {/* Dashboard Content */}
          <div className="dashboard-content">
            {/* Dashboard Header */}
            <div className="dashboard-header">
              <h1 className="dashboard-title">New report</h1>
              
              <div className="dashboard-header-actions">
                {/* Timeframe Toggle */}
                <div className="timeframe-toggle">
                  <div 
                    className={`toggle-switch ${timeframeActive ? 'active' : ''}`}
                    onClick={() => setTimeframeActive(!timeframeActive)}
                  ></div>
                  <span className="timeframe-label">Timeframe</span>
                </div>

                {/* Timeframe Selector */}
                <div className="timeframe-selector">
                  <span>Sep 1 - Nov 30, 2023</span>
                  <FiChevronDown />
                </div>
              </div>
            </div>

            {/* Main Dashboard Layout */}
            <div className="dashboard-layout">
              {/* Left Section - Stats, Platforms, Charts */}
              <div className="dashboard-left">
                {/* Stats Section */}
                <StatsCards />

                {/* Middle Row: Platforms */}
                <PlatformCards />
                
                {/* Platform Value Chart (Dark Card) */}
                <Charts />
              </div>

              {/* Right Section - Sales Activity */}
              <div className="dashboard-right">
                <SalesActivity />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
