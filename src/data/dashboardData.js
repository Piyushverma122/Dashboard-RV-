/* ============================================
   Dashboard Data - Static Data Objects
   ============================================ */

// Sidebar Navigation Data
export const sidebarNavigation = {
  mainMenu: [
    { id: 'starred', label: 'Starred', icon: 'star' },
    { id: 'recent', label: 'Recent', icon: 'clock' },
    { id: 'saleslist', label: 'Sales list', icon: 'list' },
    { id: 'goals', label: 'Goals', icon: 'target' },
  ],
  dashboard: {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
    isActive: true,
    subItems: [
      { id: 'codename', label: 'Codename' },
      { id: 'sharedwithme', label: 'Shared with me', expanded: true, subItems: [
        { id: 'cargo2go', label: 'Cargo2go' },
        { id: 'cloud3r', label: 'Cloud3r', badge: 2 },
        { id: 'idioma', label: 'Idioma' },
        { id: 'syllables', label: 'Syllables' },
        { id: 'x-0b', label: 'x-0b' },
      ]},
    ]
  },
  reports: {
    title: 'Reports',
    items: [
      { id: 'sharedwithme-reports', label: 'Share with me', expanded: true, subItems: [
        { id: 'dealsbyuser', label: 'Deals by user' },
        { id: 'dealduration', label: 'Deal duration' },
      ]},
      { id: 'myreports', label: 'My reports', expanded: true, subItems: [
        { id: 'emailsreceived', label: 'Emails received' },
        { id: 'dealduration2', label: 'Deal duration' },
        { id: 'newreport', label: 'New report', isNew: true },
      ]},
      { id: 'analytics', label: 'Analytics', badge: 7 },
    ]
  }
};

// Top Bar Users
export const topBarUsers = [
  { id: 1, name: 'Armin A.', avatar: null, color: '#4f46e5' },
  { id: 2, name: 'Eren Y.', avatar: null, color: '#f472b6' },
  { id: 3, name: 'Mikasa A.', avatar: null, color: '#e84a5f' },
  { id: 4, name: 'C', avatar: null, color: '#1a1a1a', isCompany: true },
];

// Revenue Stats
export const revenueData = {
  total: 528976.82,
  percentChange: 7.9,
  absoluteChange: 27335.00,
  previousPeriod: {
    amount: 501641.73,
    startDate: 'Jun 1',
    endDate: 'Aug 31, 2023'
  }
};

// Stats Cards Data
export const statsCards = {
  topSales: {
    label: 'Top sales',
    value: 72,
    user: 'Mikasa'
  },
  bestDeal: {
    label: 'Best deal',
    value: 42300,
    company: 'Rolf Inc.',
    user: 'Rolf Inc.'
  },
  deals: {
    label: 'Deals',
    value: 5,
    icon: 'briefcase',
    trend: null
  },
  valueCard: {
    label: 'Value',
    value: '529k',
    trend: 7.9,
    isPositive: true
  },
  winRate: {
    label: 'Win rate',
    value: null,
    trend: 1.2,
    isPositive: false
  }
};

// Progress/Sales People Data
export const salesPeopleProgress = [
  { id: 1, name: 'Armin A.', initials: 'AA', amount: 209633, percent: 39.63, avatar: null, color: '#1a1a1a', barColor: '#ef4444' },
  { id: 2, name: 'Mikasa A.', initials: 'MA', amount: 156841, percent: 29.65, avatar: null, color: '#e84a5f', barColor: '#ef4444' },
  { id: 3, name: 'Eren Y.', initials: 'EY', amount: 117115, percent: 22.14, avatar: null, color: '#f472b6', barColor: '#fca5a5' },
  { id: 4, name: 'Company', initials: 'C', amount: 45386, percent: 8.58, avatar: null, color: '#1a1a1a', barColor: '#f97316' },
];

// Platform Stats
export const platformStats = [
  { id: 1, name: 'Dribbble', icon: 'dribbble', value: 227459, percent: 43, color: '#ea4c89' },
  { id: 2, name: 'Instagram', icon: 'instagram', value: 142823, percent: 27, color: '#e4405f' },
  { id: 3, name: 'Behance', icon: 'behance', value: 89935, percent: 11, color: '#1769ff' },
  { id: 4, name: 'Google', icon: 'google', value: 37028, percent: 7, color: '#4285f4' },
];

// Referrer Category Data (for bar chart)
export const referrerData = [
  { id: 1, name: 'Dribbble', icon: 'dribbble', value: 65, color: '#ea4c89' },
  { id: 2, name: 'Behance', icon: 'behance', value: 50, color: '#1769ff' },
  { id: 3, name: 'Google', icon: 'google', value: 35, color: '#4285f4' },
  { id: 4, name: 'Google', icon: 'google', value: 45, color: '#34a853' },
];

// Sales Team Table Data
export const salesTeamData = [
  { 
    id: 1, 
    name: 'Armin A.', 
    revenue: 209633, 
    sales: 41, 
    leads: 118, 
    kpi: 0.84, 
    winLoss: '31%',
    wValue: 12,
    lValue: 29,
    avatar: null, 
    color: '#1a1a1a',
    achievements: []
  },
  { 
    id: 2, 
    name: 'Mikasa A.', 
    revenue: 156841, 
    sales: 54, 
    leads: 103, 
    kpi: 0.89, 
    winLoss: '39%',
    wValue: 21,
    lValue: 33,
    avatar: null, 
    color: '#e84a5f',
    achievements: ['Top sales 🔥', 'Sales streak 🔥', 'Top review ⭐'],
    hasBadge: true
  },
  { 
    id: 3, 
    name: 'Eren Y.', 
    revenue: 117115, 
    sales: 22, 
    leads: 84, 
    kpi: 0.79, 
    winLoss: '28%',
    wValue: 15,
    lValue: 38,
    avatar: null, 
    color: '#f472b6',
    achievements: []
  },
];

// Platform Value Chart Data (Bar Chart)
export const platformValueData = {
  platform: 'Dribbble',
  tabs: ['Revenue', 'Leads', 'W/L'],
  activeTab: 'Revenue',
  stats: {
    revenue: 18552,
    leads: '373 97/276',
    winLoss: '16% 51/318'
  },
  chartData: [
    { month: 'Jul', value: 2500 },
    { month: 'Aug', value: 6901 },
    { month: 'Sep', value: 7800 },
    { month: 'Oct', value: 11035 },
    { month: 'Nov', value: 9288 },
  ]
};

// Work with Platforms (Pie Chart Data)
export const workWithPlatformsData = {
  total: {
    percent: 45.3,
    value: 71048
  },
  platforms: [
    { name: 'Dribbble', percent: 28.1, value: 44072, color: '#ea4c89' },
    { name: 'Instagram', percent: 14.1, value: 22112, color: '#e1306c' },
    { name: 'Google', percent: 5.4, value: 8469, color: '#06b6d4' },
    { name: 'Other', percent: 7.1, value: 11135, color: '#64748b' },
  ]
};

// Sales Dynamic Line Chart Data
export const salesDynamicData = {
  weeks: ['W 1', 'W 2', 'W 3', 'W 4', 'W 5', 'W 6', 'W 7', 'W 8', 'W 9', 'W 10', 'W 11'],
  data: [
    { week: 'W 1', value: 15 },
    { week: 'W 2', value: 20 },
    { week: 'W 3', value: 18 },
    { week: 'W 4', value: 25 },
    { week: 'W 5', value: 22 },
    { week: 'W 6', value: 28 },
    { week: 'W 7', value: 35 },
    { week: 'W 8', value: 42 },
    { week: 'W 9', value: 38 },
    { week: 'W 10', value: 55 },
    { week: 'W 11', value: 50 },
  ],
  ranking: {
    position: 3,
    value: 156841
  }
};

// Timeframe Options
export const timeframeOptions = [
  { id: 'week', label: 'This week' },
  { id: 'month', label: 'This month' },
  { id: 'quarter', label: 'This quarter' },
  { id: 'custom', label: 'Sep 1 - Nov 30, 2023' },
];
