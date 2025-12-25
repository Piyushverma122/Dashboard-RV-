/* ============================================
   Sidebar Component - Tree Structure with Icon Bar
   ============================================ */

import React, { useState, useCallback, memo } from 'react';
import { 
  FiStar, 
  FiClock, 
  FiList, 
  FiTarget, 
  FiChevronDown, 
  FiChevronRight,
  FiPlus,
  FiSettings,
  FiFolder,
  FiLink
} from 'react-icons/fi';
import { HiOutlineViewGrid } from 'react-icons/hi';
import { RiCheckboxMultipleLine } from 'react-icons/ri';
import { BiCommand } from 'react-icons/bi';

const Sidebar = () => {
  const [expandedMenus, setExpandedMenus] = useState({
    dashboard: true,
    codename: true,
    sharedWithMe: true,
    reports: true,
    myReports: true,
    shareWithMeReports: true
  });

  // Toggle submenu expansion - memoized
  const toggleMenu = useCallback((menuId) => {
    setExpandedMenus(prev => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  }, []);

  // Tree Item Component
  const TreeItem = ({ children, label, icon, hasChildren, isExpanded, onToggle, isActive, badge, isHighlight, level = 0 }) => {
    return (
      <div className={`tree-node level-${level}`}>
        <div 
          className={`tree-item ${isActive ? 'active' : ''} ${isHighlight ? 'highlight' : ''}`}
          onClick={onToggle}
        >
          {hasChildren && (
            <span className="tree-toggle">
              {isExpanded ? <FiChevronDown /> : <FiChevronRight />}
            </span>
          )}
          {!hasChildren && <span className="tree-spacer"></span>}
          {icon && <span className="tree-icon">{icon}</span>}
          <span className="tree-label">{label}</span>
          {badge && <span className="tree-badge">{badge}</span>}
        </div>
        {hasChildren && isExpanded && (
          <div className="tree-children">
            {children}
          </div>
        )}
      </div>
    );
  };

  // Leaf Item (no children)
  const TreeLeaf = ({ label, isActive, isHighlight, badge, level = 0 }) => {
    return (
      <div className={`tree-node level-${level}`}>
        <div className={`tree-item tree-leaf ${isActive ? 'active' : ''} ${isHighlight ? 'highlight' : ''}`}>
          <span className="tree-line"></span>
          <span className="tree-label">{label}</span>
          {badge && <span className="tree-badge">{badge}</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="sidebar-container">
      {/* Icon Sidebar - Mini */}
      <aside className="sidebar-icons">
        <div className="icon-logo">
          <div className="logo-icon">C</div>
        </div>
        
        <nav className="icon-nav">
          <div className="icon-item">
            <FiStar />
          </div>
          <div className="icon-item active">
            <HiOutlineViewGrid />
          </div>
          <div className="icon-item">
            <RiCheckboxMultipleLine />
          </div>
          <div className="icon-item">
            <BiCommand />
          </div>
          <div className="icon-item">
            <FiLink />
          </div>
        </nav>

        <div className="icon-footer">
          <div className="icon-item has-notification">
            <FiSettings />
          </div>
        </div>
      </aside>

      {/* Main Sidebar - Tree */}
      <aside className="sidebar">
        {/* Logo Section */}
        <div className="sidebar-logo">
          <span className="logo-text">
            Codename.com
            <FiChevronDown />
          </span>
        </div>

        {/* Main Navigation */}
        <nav className="sidebar-nav">
          {/* Quick Access Section */}
          <div className="nav-section quick-access">
            <div className="quick-item">
              <FiStar />
              <span>Starred</span>
            </div>
            <div className="quick-item">
              <FiClock />
              <span>Recent</span>
            </div>
          </div>

        {/* Main Menu Items */}
        <div className="nav-section">
          <div className="menu-item">
            <FiList />
            <span>Sales list</span>
          </div>
          <div className="menu-item">
            <FiTarget />
            <span>Goals</span>
          </div>
        </div>

        {/* Dashboard Section with Tree */}
        <div className="nav-section">
          <div className="menu-item dashboard-btn">
            <HiOutlineViewGrid />
            <span>Dashboard</span>
            <FiPlus className="add-icon" />
          </div>

          {/* Tree Structure */}
          <div className="tree-container">
            {/* Codename */}
            <TreeItem 
              label="Codename"
              hasChildren={true}
              isExpanded={expandedMenus.codename}
              onToggle={() => toggleMenu('codename')}
              level={0}
            >
              {/* Shared with me */}
              <TreeItem 
                label="Shared with me"
                hasChildren={true}
                isExpanded={expandedMenus.sharedWithMe}
                onToggle={() => toggleMenu('sharedWithMe')}
                level={1}
              >
                <TreeLeaf label="Cargo2go" level={2} />
                <TreeLeaf label="Cloudz3r" badge="2" level={2} />
                <TreeLeaf label="Idioma" level={2} />
                <TreeLeaf label="Syllables" level={2} />
                <TreeLeaf label="x-0b" level={2} />
              </TreeItem>
            </TreeItem>
          </div>
        </div>

        {/* Reports Section */}
        <div className="nav-section">
          <div className="section-header">
            <span>Reports</span>
            <FiPlus className="add-icon" />
          </div>

          <div className="tree-container">
            {/* Share with me */}
            <TreeItem 
              label="Share with me"
              hasChildren={true}
              isExpanded={expandedMenus.shareWithMeReports}
              onToggle={() => toggleMenu('shareWithMeReports')}
              level={0}
            >
              <TreeLeaf label="Deals by user" level={1} />
              <TreeLeaf label="Deal duration" level={1} />
            </TreeItem>

            {/* My reports */}
            <TreeItem 
              label="My reports"
              hasChildren={true}
              isExpanded={expandedMenus.myReports}
              onToggle={() => toggleMenu('myReports')}
              level={0}
            >
              <TreeLeaf label="Emails received" level={1} />
              <TreeLeaf label="Deal duration" level={1} />
              <TreeLeaf label="New report" isHighlight={true} level={1} />
            </TreeItem>

            {/* Analytics */}
            <div className="tree-node level-0">
              <div className="tree-item tree-leaf">
                <span className="tree-line"></span>
                <span className="tree-label">Analytics</span>
                <span className="tree-badge warning">7</span>
              </div>
            </div>
          </div>
        </div>
        </nav>

      {/* Sidebar Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-item">
          <FiFolder />
          <span>Manage folders</span>
        </div>
      </div>
    </aside>
    </div>
  );
};

export default Sidebar;
