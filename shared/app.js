const STORAGE_KEY = 'feedbackEntries';

function getEntries() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

// 'YYYY-MM-DD' in local time — used for date-filter comparisons
function localDateStr(isoString) {
  const d = new Date(isoString);
  return d.getFullYear() + '-'
    + String(d.getMonth() + 1).padStart(2, '0') + '-'
    + String(d.getDate()).padStart(2, '0');
}

// 'DD/MM/YYYY HH:MM' — display format for Vietnamese audience
function formatDate(isoString) {
  const d = new Date(isoString);
  return String(d.getDate()).padStart(2, '0') + '/'
    + String(d.getMonth() + 1).padStart(2, '0') + '/'
    + d.getFullYear() + ' '
    + String(d.getHours()).padStart(2, '0') + ':'
    + String(d.getMinutes()).padStart(2, '0');
}
