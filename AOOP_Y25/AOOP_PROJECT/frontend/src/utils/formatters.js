/**
 * Formats a numeric or string amount to Indian Rupee (₹) currency style.
 * Example: 24450 -> "₹ 24,450.00"
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) {
    return '₹ 0.00';
  }
  const numeric = typeof amount === 'string' ? parseFloat(amount) : amount;

  const formatted = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(numeric);

  return `₹ ${formatted}`;
};

/**
 * Formats compact numbers in Indian Rupee like "₹3.6k" or "₹6.8k".
 */
export const formatCompact = (amount) => {
  const numeric = typeof amount === 'string' ? parseFloat(amount) : (amount || 0);
  if (Math.abs(numeric) >= 100000) {
    return `₹${(numeric / 100000).toFixed(1)}L`;
  }
  if (Math.abs(numeric) >= 1000) {
    return `₹${(numeric / 1000).toFixed(1)}k`;
  }
  return `₹${numeric.toFixed(0)}`;
};

/**
 * Formats an ISO date string to a clean human-readable date and time.
 * Example: "01-03-2026 • 07:00 PM"
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;

  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  let hours = date.getHours();
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  const strHours = String(hours).padStart(2, '0');

  return `${day}-${month}-${year} • ${strHours}:${minutes} ${ampm}`;
};

/**
 * Relative time formatter (e.g. "7 hours ago", "11 hours ago").
 */
export const formatRelativeTime = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return '';

  const now = new Date();
  const diffMs = now - date;
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));

  if (diffHours < 1) return 'Just now';
  if (diffHours === 1) return '1 hour ago';
  if (diffHours < 24) return `${diffHours} hours ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays} days ago`;
};

/**
 * Truncates an ID with ellipsis.
 */
export const truncateText = (str, maxLength = 20) => {
  if (!str) return '';
  if (str.length <= maxLength) return str;
  return `${str.substring(0, maxLength)}...`;
};
