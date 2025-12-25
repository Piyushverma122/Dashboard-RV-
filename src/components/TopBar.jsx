/* ============================================
   TopBar Component
   ============================================ */

import React, { memo, useCallback } from 'react';
import { 
  FiSearch, 
  FiPlus, 
  FiShare2, 
  FiDownload, 
  FiUpload,
  FiMenu
} from 'react-icons/fi';
import { topBarUsers } from '../data/dashboardData';

const TopBar = memo(({ showSearchOnly = false, showContentOnly = false }) => {
  // Generate initials from name - memoized
  const getInitials = useCallback((name) => {
    return name.split(' ').map(n => n[0]).join('');
  }, []);

  // Show only search bar
  if (showSearchOnly) {
    return (
      <div className="topbar-search-only">
        <div className="search-wrapper">
          <FiSearch className="search-icon" />
          <input 
            type="text" 
            className="search-input" 
            placeholder='Try searching "insights"'
          />
        </div>

        {/* Right Side Actions */}
        <div className="search-actions">
          <button className="toggle-view-btn">
            <FiMenu />
          </button>
          <div className="user-profile-avatar">
            <div className="sunset-avatar"></div>
          </div>
          <button className="add-btn-primary">
            <FiPlus />
          </button>
        </div>
      </div>
    );
  }

  // Show only content (users + actions)
  if (showContentOnly) {
    return (
      <div className="topbar-content">
        {/* User Avatars */}
        <div className="topbar-users">
          <button className="add-user-btn">
            <FiPlus />
          </button>
          
          <div className="user-avatars">
            {topBarUsers.map((user) => (
              <div key={user.id} className="user-avatar-item">
                <div 
                  className="avatar-placeholder"
                  style={{ background: user.color }}
                >
                  {user.isCompany ? user.name : getInitials(user.name)}
                </div>
                {!user.isCompany && (
                  <span className="avatar-name">{user.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="topbar-actions">
          <button className="action-btn">
            <FiShare2 />
          </button>
          <button className="action-btn">
            <FiDownload />
          </button>
          <button className="action-btn">
            <FiUpload />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="topbar">
      {/* Left Section - Search + Users */}
      <div className="topbar-left">
        {/* Search Section */}
        <div className="topbar-search">
          <div className="search-wrapper">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              className="search-input" 
              placeholder='Try searching "insights"'
            />
          </div>
        </div>

        {/* User Avatars - Below Search */}
        <div className="topbar-users">
          <button className="add-user-btn">
            <FiPlus />
          </button>
          
          <div className="user-avatars">
            {topBarUsers.map((user) => (
              <div key={user.id} className="user-avatar-item">
                <div 
                  className="avatar-placeholder"
                  style={{ background: user.color }}
                >
                  {user.isCompany ? user.name : getInitials(user.name)}
                </div>
                {!user.isCompany && (
                  <span className="avatar-name">{user.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="topbar-actions">
        <button className="action-btn">
          <FiShare2 />
        </button>
        <button className="action-btn">
          <FiDownload />
        </button>
        <button className="action-btn">
          <FiUpload />
        </button>
        <button className="action-btn action-btn-primary">
          <FiPlus />
        </button>
      </div>
    </div>
  );
});

TopBar.displayName = 'TopBar';

export default TopBar;
