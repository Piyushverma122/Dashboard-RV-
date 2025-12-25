/* ============================================
   Sidebar Component
   ============================================ */

import React, { useState } from 'react';
import { 
  FiStar, 
  FiClock, 
  FiList, 
  FiTarget, 
  FiChevronDown, 
  FiChevronRight,
  FiPlus,
  FiSettings,
  FiFolder
} from 'react-icons/fi';
import { HiOutlineViewGrid } from 'react-icons/hi';
import { BiLayer } from 'react-icons/bi';
import { RiCheckboxMultipleLine } from 'react-icons/ri';

const Sidebar = () => {
  const [expandedMenus, setExpandedMenus] = useState({
    dashboard: true,
    sharedWithMe: true,
    reports: true,
    myReports: true,
    shareWithMeReports: true
  });

  // Toggle submenu expansion
  const toggleMenu = (menuId) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  };

  return (
    <aside className="sidebar">
      {/* Logo Section */}
      <div className="sidebar-logo">
        <div className="logo-icon">C</div>
        <span className="logo-text">
          Codename.com
          <FiChevronDown />
        </span>
      </div>

      {/* Main Navigation */}
      <nav className="sidebar-nav">
        {/* Quick Access Section */}
        <div className="nav-section">
          <div className="nav-item">
            <span className="nav-item-icon"><FiStar /></span>
            <span className="nav-item-text">Starred</span>
          </div>
          <div className="nav-item">
            <span className="nav-item-icon"><FiClock /></span>
            <span className="nav-item-text">Recent</span>
          </div>
          <div className="nav-item">
            <span className="nav-item-icon"><FiList /></span>
            <span className="nav-item-text">Sales list</span>
          </div>
          <div className="nav-item">
            <span className="nav-item-icon"><FiTarget /></span>
            <span className="nav-item-text">Goals</span>
          </div>
        </div>

        {/* Dashboard Section */}
        <div className="nav-section">
          <div 
            className="nav-item dashboard-active"
            onClick={() => toggleMenu('dashboard')}
          >
            <span className="nav-item-icon"><HiOutlineViewGrid /></span>
            <span className="nav-item-text">Dashboard</span>
            <FiPlus className="nav-item-arrow" style={{ transform: 'none' }} />
          </div>

          <div className={`nav-submenu ${expandedMenus.dashboard ? 'expanded' : ''}`}>
            <div className="nav-submenu-item">
              <span className="submenu-dot"></span>
              Codename
            </div>
            
            <div 
              className="nav-item" 
              style={{ paddingLeft: 0, marginTop: '8px' }}
              onClick={() => toggleMenu('sharedWithMe')}
            >
              <span className="nav-item-text">Shared with me</span>
              <FiChevronDown className={`nav-item-arrow ${expandedMenus.sharedWithMe ? '' : 'collapsed'}`} />
            </div>
            
            <div className={`nav-submenu ${expandedMenus.sharedWithMe ? 'expanded' : ''}`} style={{ paddingLeft: 0 }}>
              <div className="nav-submenu-item">
                <span className="submenu-dot"></span>
                Cargo2go
              </div>
              <div className="nav-submenu-item">
                <span className="submenu-dot"></span>
                Cloud3r
                <span className="nav-item-badge" style={{ marginLeft: 'auto' }}>2</span>
              </div>
              <div className="nav-submenu-item">
                <span className="submenu-dot"></span>
                Idioma
              </div>
              <div className="nav-submenu-item">
                <span className="submenu-dot"></span>
                Syllables
              </div>
              <div className="nav-submenu-item">
                <span className="submenu-dot"></span>
                x-0b
              </div>
            </div>
          </div>
        </div>

        {/* Reports Section */}
        <div className="nav-section">
          <div className="nav-section-title">
            Reports
            <span className="nav-section-title-add"><FiPlus /></span>
          </div>

          {/* Share with me */}
          <div 
            className="nav-item"
            onClick={() => toggleMenu('shareWithMeReports')}
          >
            <span className="nav-item-icon"><BiLayer /></span>
            <span className="nav-item-text">Share with me</span>
            <FiChevronDown className={`nav-item-arrow ${expandedMenus.shareWithMeReports ? '' : 'collapsed'}`} />
          </div>
          
          <div className={`nav-submenu ${expandedMenus.shareWithMeReports ? 'expanded' : ''}`}>
            <div className="nav-submenu-item">
              <span className="submenu-dot"></span>
              Deals by user
            </div>
            <div className="nav-submenu-item">
              <span className="submenu-dot"></span>
              Deal duration
            </div>
          </div>

          {/* My reports */}
          <div 
            className="nav-item"
            onClick={() => toggleMenu('myReports')}
          >
            <span className="nav-item-icon"><RiCheckboxMultipleLine /></span>
            <span className="nav-item-text">My reports</span>
            <FiChevronDown className={`nav-item-arrow ${expandedMenus.myReports ? '' : 'collapsed'}`} />
          </div>
          
          <div className={`nav-submenu ${expandedMenus.myReports ? 'expanded' : ''}`}>
            <div className="nav-submenu-item">
              <span className="submenu-dot"></span>
              Emails received
            </div>
            <div className="nav-submenu-item">
              <span className="submenu-dot"></span>
              Deal duration
            </div>
            <div className="nav-submenu-item active">
              <span className="submenu-dot"></span>
              New report
            </div>
          </div>

          {/* Analytics */}
          <div className="nav-item">
            <span className="nav-item-icon"><FiTarget /></span>
            <span className="nav-item-text">Analytics</span>
            <span className="nav-item-badge">7</span>
          </div>
        </div>

        {/* Manage Folders */}
        <div className="manage-folders">
          <FiFolder />
          Manage folders
        </div>
      </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-item">
          <FiSettings />
          <span className="notification-dot"></span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
