/* ============================================
   TopBar Component
   ============================================ */

import React from 'react';
import { 
  FiSearch, 
  FiPlus, 
  FiShare2, 
  FiDownload, 
  FiUpload 
} from 'react-icons/fi';
import { topBarUsers } from '../data/dashboardData';

const TopBar = () => {
  // Generate initials from name
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <div className="topbar">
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
        <button className="action-btn action-btn-primary">
          <FiPlus />
        </button>
      </div>
    </div>
  );
};

export default TopBar;
