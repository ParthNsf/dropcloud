export const MOCK_USERS = [
    {
      id: 'user-001',
      name: 'Arjun Shah',
      email: 'arjun.shah@dropcloud.io',
      avatar: null,
      initials: 'AS',
      plan: 'pro',
      storageUsed: 13312, // MB
      storageTotal: 102400, // MB (100GB)
      filesCount: 48,
      shareLinksActive: 12,
      joinedAt: '2025-08-14T10:00:00Z',
      status: 'active',
      role: 'user',
    },
    {
      id: 'user-002',
      name: 'Priya Mehta',
      email: 'priya.mehta@gmail.com',
      avatar: null,
      initials: 'PM',
      plan: 'free',
      storageUsed: 819, // MB
      storageTotal: 5120, // MB (5GB)
      filesCount: 11,
      shareLinksActive: 2,
      joinedAt: '2025-11-02T08:30:00Z',
      status: 'active',
      role: 'user',
    },
    {
      id: 'user-003',
      name: 'Rohan Das',
      email: 'rohan.das@techcorp.in',
      avatar: null,
      initials: 'RD',
      plan: 'business',
      storageUsed: 239616, // MB
      storageTotal: 1024000, // MB (1TB)
      filesCount: 312,
      shareLinksActive: 67,
      joinedAt: '2025-06-19T14:00:00Z',
      status: 'active',
      role: 'user',
    },
    {
      id: 'user-admin',
      name: 'Admin User',
      email: 'admin@dropcloud.io',
      avatar: null,
      initials: 'AU',
      plan: 'business',
      storageUsed: 0,
      storageTotal: 1024000,
      filesCount: 0,
      shareLinksActive: 0,
      joinedAt: '2025-01-01T00:00:00Z',
      status: 'active',
      role: 'admin',
    },
  ];
  
  export const FILE_TYPES = {
    pdf: { color: '#EF4444', bg: 'rgba(239,68,68,0.12)', label: 'PDF', ext: 'pdf' },
    jpg: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Image', ext: 'jpg' },
    jpeg: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Image', ext: 'jpeg' },
    png: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Image', ext: 'png' },
    gif: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Image', ext: 'gif' },
    zip: { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', label: 'Archive', ext: 'zip' },
    rar: { color: '#F59E0B', bg: 'rgba(245,158,11,0.12)', label: 'Archive', ext: 'rar' },
    xlsx: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Spreadsheet', ext: 'xlsx' },
    xls: { color: '#10B981', bg: 'rgba(16,185,129,0.12)', label: 'Spreadsheet', ext: 'xls' },
    mp4: { color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', label: 'Video', ext: 'mp4' },
    mov: { color: '#7C3AED', bg: 'rgba(124,58,237,0.12)', label: 'Video', ext: 'mov' },
    mp3: { color: '#00D4FF', bg: 'rgba(0,212,255,0.12)', label: 'Audio', ext: 'mp3' },
    docx: { color: '#0066FF', bg: 'rgba(0,102,255,0.12)', label: 'Document', ext: 'docx' },
    doc: { color: '#0066FF', bg: 'rgba(0,102,255,0.12)', label: 'Document', ext: 'doc' },
    pptx: { color: '#F97316', bg: 'rgba(249,115,22,0.12)', label: 'Presentation', ext: 'pptx' },
    txt: { color: '#94A3B8', bg: 'rgba(148,163,184,0.12)', label: 'Text', ext: 'txt' },
    default: { color: '#94A3B8', bg: 'rgba(148,163,184,0.12)', label: 'File', ext: '' },
  };
  
  export const MOCK_FILES = [
    {
      id: 'file-001',
      name: 'Project_Proposal.pdf',
      displayName: 'Project Proposal Q1 2026',
      ext: 'pdf',
      type: 'pdf',
      size: 2457600, // bytes
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'public',
      shareLink: 'dropcloud.io/s/xK9mP2',
      sharedWith: ['user-002'],
      tags: ['proposal', 'q1', 'client'],
      description: 'Comprehensive project proposal for the Q1 2026 client engagement covering scope, timeline, and budget.',
      uploadedAt: '2026-03-20T09:15:00Z',
      updatedAt: '2026-03-20T09:15:00Z',
      downloads: 14,
      views: 38,
    },
    {
      id: 'file-002',
      name: 'Team_Photo.jpg',
      displayName: 'Team Photo — Offsite 2026',
      ext: 'jpg',
      type: 'jpg',
      size: 5242880,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: null,
      sharedWith: [],
      tags: ['team', 'offsite'],
      description: 'Group photo from the annual offsite retreat in Goa.',
      uploadedAt: '2026-03-18T14:30:00Z',
      updatedAt: '2026-03-18T14:30:00Z',
      downloads: 0,
      views: 3,
    },
    {
      id: 'file-003',
      name: 'Source_Code_v2.zip',
      displayName: 'Source Code Archive v2.0',
      ext: 'zip',
      type: 'zip',
      size: 18874368,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: 'dropcloud.io/s/aB3cD4',
      sharedWith: ['user-003'],
      tags: ['code', 'archive', 'v2'],
      description: 'Full source code archive for version 2.0 release.',
      uploadedAt: '2026-03-15T11:00:00Z',
      updatedAt: '2026-03-17T16:45:00Z',
      downloads: 7,
      views: 12,
    },
    {
      id: 'file-004',
      name: 'Design_Assets.zip',
      displayName: 'Design Assets Bundle',
      ext: 'zip',
      type: 'zip',
      size: 52428800,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'public',
      shareLink: 'dropcloud.io/s/fG7hI8',
      sharedWith: ['user-002', 'user-003'],
      tags: ['design', 'figma', 'assets'],
      description: 'Complete design system assets including icons, illustrations, and component exports.',
      uploadedAt: '2026-03-12T10:20:00Z',
      updatedAt: '2026-03-12T10:20:00Z',
      downloads: 23,
      views: 61,
    },
    {
      id: 'file-005',
      name: 'Q2_Report.xlsx',
      displayName: 'Q2 Financial Report 2026',
      ext: 'xlsx',
      type: 'xlsx',
      size: 1048576,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: null,
      sharedWith: [],
      tags: ['finance', 'q2', 'report'],
      description: 'Quarterly financial performance report with forecasts and variance analysis.',
      uploadedAt: '2026-03-10T08:00:00Z',
      updatedAt: '2026-03-10T08:00:00Z',
      downloads: 0,
      views: 5,
    },
    {
      id: 'file-006',
      name: 'Intro_Video.mp4',
      displayName: 'Product Intro Video',
      ext: 'mp4',
      type: 'mp4',
      size: 157286400,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'public',
      shareLink: 'dropcloud.io/s/jK1lM2',
      sharedWith: [],
      tags: ['video', 'marketing', 'product'],
      description: 'Official product introduction video for the DropCloud launch campaign.',
      uploadedAt: '2026-03-08T16:00:00Z',
      updatedAt: '2026-03-08T16:00:00Z',
      downloads: 45,
      views: 189,
    },
    {
      id: 'file-007',
      name: 'Brand_Guidelines.pdf',
      displayName: 'Brand Guidelines 2026',
      ext: 'pdf',
      type: 'pdf',
      size: 3145728,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'public',
      shareLink: 'dropcloud.io/s/nO3pQ4',
      sharedWith: ['user-002'],
      tags: ['brand', 'design', 'guidelines'],
      description: 'Complete brand identity guidelines including logo usage, color palette, and typography.',
      uploadedAt: '2026-03-06T12:00:00Z',
      updatedAt: '2026-03-06T12:00:00Z',
      downloads: 18,
      views: 44,
    },
    {
      id: 'file-008',
      name: 'API_Documentation.docx',
      displayName: 'REST API Documentation v3',
      ext: 'docx',
      type: 'docx',
      size: 786432,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: null,
      sharedWith: [],
      tags: ['api', 'docs', 'technical'],
      description: 'Complete REST API documentation for the v3 release with endpoint specs and examples.',
      uploadedAt: '2026-03-04T09:30:00Z',
      updatedAt: '2026-03-05T14:00:00Z',
      downloads: 0,
      views: 2,
    },
    {
      id: 'file-009',
      name: 'Roadmap_2026.pptx',
      displayName: 'Product Roadmap 2026',
      ext: 'pptx',
      type: 'pptx',
      size: 8388608,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: 'dropcloud.io/s/rS5tU6',
      sharedWith: ['user-003'],
      tags: ['roadmap', 'product', '2026'],
      description: 'Strategic product roadmap presentation for stakeholders covering H1 and H2 2026.',
      uploadedAt: '2026-03-01T11:00:00Z',
      updatedAt: '2026-03-01T11:00:00Z',
      downloads: 3,
      views: 9,
    },
    {
      id: 'file-010',
      name: 'User_Research.pdf',
      displayName: 'User Research Report — Feb 2026',
      ext: 'pdf',
      type: 'pdf',
      size: 4194304,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: null,
      sharedWith: [],
      tags: ['ux', 'research', 'report'],
      description: 'Qualitative and quantitative user research findings from February 2026 interviews.',
      uploadedAt: '2026-02-28T15:30:00Z',
      updatedAt: '2026-02-28T15:30:00Z',
      downloads: 0,
      views: 7,
    },
    {
      id: 'file-011',
      name: 'Database_Backup.zip',
      displayName: 'DB Backup — March 2026',
      ext: 'zip',
      type: 'zip',
      size: 31457280,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'private',
      shareLink: null,
      sharedWith: [],
      tags: ['backup', 'database', 'march'],
      description: 'Full database snapshot backup taken on March 1, 2026.',
      uploadedAt: '2026-03-01T00:05:00Z',
      updatedAt: '2026-03-01T00:05:00Z',
      downloads: 0,
      views: 1,
    },
    {
      id: 'file-012',
      name: 'Demo_Recording.mp4',
      displayName: 'Product Demo Recording',
      ext: 'mp4',
      type: 'mp4',
      size: 209715200,
      ownerId: 'user-001',
      ownerName: 'Arjun Shah',
      visibility: 'public',
      shareLink: 'dropcloud.io/s/vW7xY8',
      sharedWith: ['user-002', 'user-003'],
      tags: ['demo', 'video', 'sales'],
      description: 'Full product demo recording used for sales calls and onboarding.',
      uploadedAt: '2026-02-25T10:00:00Z',
      updatedAt: '2026-02-25T10:00:00Z',
      downloads: 31,
      views: 124,
    },
  ];
  
  export const ACTIVITY_FEED = [
    { id: 'act-001', type: 'upload', fileId: 'file-001', fileName: 'Project_Proposal.pdf', userId: 'user-001', userName: 'Arjun Shah', timestamp: '2026-03-20T09:15:00Z', detail: 'Uploaded' },
    { id: 'act-002', type: 'share', fileId: 'file-004', fileName: 'Design_Assets.zip', userId: 'user-001', userName: 'Arjun Shah', timestamp: '2026-03-20T08:44:00Z', detail: 'Shared publicly' },
    { id: 'act-003', type: 'download', fileId: 'file-006', fileName: 'Intro_Video.mp4', userId: 'user-002', userName: 'Priya Mehta', timestamp: '2026-03-19T22:10:00Z', detail: 'Downloaded' },
    { id: 'act-004', type: 'view', fileId: 'file-003', fileName: 'Source_Code_v2.zip', userId: 'user-003', userName: 'Rohan Das', timestamp: '2026-03-19T17:30:00Z', detail: 'Viewed' },
    { id: 'act-005', type: 'upload', fileId: 'file-002', fileName: 'Team_Photo.jpg', userId: 'user-001', userName: 'Arjun Shah', timestamp: '2026-03-18T14:30:00Z', detail: 'Uploaded' },
    { id: 'act-006', type: 'delete', fileId: null, fileName: 'Old_Mockups_v1.zip', userId: 'user-001', userName: 'Arjun Shah', timestamp: '2026-03-17T11:00:00Z', detail: 'Deleted' },
    { id: 'act-007', type: 'share', fileId: 'file-003', fileName: 'Source_Code_v2.zip', userId: 'user-001', userName: 'Arjun Shah', timestamp: '2026-03-17T10:55:00Z', detail: 'Shared with Rohan Das' },
    { id: 'act-008', type: 'download', fileId: 'file-004', fileName: 'Design_Assets.zip', userId: 'user-003', userName: 'Rohan Das', timestamp: '2026-03-16T09:20:00Z', detail: 'Downloaded' },
  ];
  
  export const UPLOAD_ACTIVITY_CHART = [
    { date: 'Mar 8', uploads: 3, downloads: 12 },
    { date: 'Mar 9', uploads: 1, downloads: 8 },
    { date: 'Mar 10', uploads: 4, downloads: 19 },
    { date: 'Mar 11', uploads: 0, downloads: 5 },
    { date: 'Mar 12', uploads: 6, downloads: 31 },
    { date: 'Mar 13', uploads: 2, downloads: 14 },
    { date: 'Mar 14', uploads: 1, downloads: 7 },
    { date: 'Mar 15', uploads: 5, downloads: 22 },
    { date: 'Mar 16', uploads: 3, downloads: 18 },
    { date: 'Mar 17', uploads: 2, downloads: 11 },
    { date: 'Mar 18', uploads: 4, downloads: 24 },
    { date: 'Mar 19', uploads: 1, downloads: 9 },
    { date: 'Mar 20', uploads: 2, downloads: 15 },
    { date: 'Mar 21', uploads: 1, downloads: 6 },
  ];
  
  export const STORAGE_BY_TYPE_DATA = [
    { type: 'Videos', size: 366, color: '#7C3AED' },
    { type: 'Archives', size: 102, color: '#F59E0B' },
    { type: 'Images', size: 24, color: '#10B981' },
    { type: 'Documents', size: 11, color: '#0066FF' },
    { type: 'Others', size: 9, color: '#94A3B8' },
  ];
  
  export const PLANS = {
    free: { name: 'Free', storage: 5120, price: 0, color: '#94A3B8' },
    pro: { name: 'Pro', storage: 102400, price: 299, color: '#0066FF' },
    business: { name: 'Business', storage: 1024000, price: 799, color: '#7C3AED' },
  };
  
  export function formatBytes(bytes, decimals = 1) {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    let i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(dm)) + ' ' + sizes?.[i];
  }
  
  export function formatMB(mb, decimals = 1) {
    if (mb < 1024) return mb?.toFixed(decimals) + ' MB';
    const gb = mb / 1024;
    if (gb < 1024) return gb?.toFixed(decimals) + ' GB';
    return (gb / 1024)?.toFixed(decimals) + ' TB';
  }
  
  export function getRelativeTime(isoString) {
    const now = new Date('2026-03-21T19:18:41Z');
    const past = new Date(isoString);
    const diffMs = now - past;
    const diffSec = Math.floor(diffMs / 1000);
    const diffMin = Math.floor(diffSec / 60);
    const diffHr = Math.floor(diffMin / 60);
    const diffDay = Math.floor(diffHr / 24);
    if (diffSec < 60) return 'just now';
    if (diffMin < 60) return `${diffMin}m ago`;
    if (diffHr < 24) return `${diffHr}h ago`;
    if (diffDay === 1) return 'yesterday';
    if (diffDay < 7) return `${diffDay}d ago`;
    return past?.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }
  
  export function getFileTypeInfo(ext) {
    return FILE_TYPES?.[ext?.toLowerCase()] || FILE_TYPES?.default;
  }
  
  export function generateShareId() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars?.charAt(Math.floor(Math.random() * chars?.length));
    }
    return result;
  }
  
  export const CURRENT_USER = MOCK_USERS?.[0]; // Arjun Shah (pro)