window.FlowDeskUtils = (() => {
  function getCurrencySymbol(currency) {
    const map = {
      USD: '$',
      EUR: '€',
      GBP: '£'
    };

    return map[currency] || '$';
  }

  function formatMoney(value, currency) {
    const symbol = getCurrencySymbol(currency);
    return `${symbol}${new Intl.NumberFormat('en-US').format(value)}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function getStatusLabel(status) {
    const labels = {
      new: 'New',
      negotiation: 'Negotiation',
      won: 'Won',
      lost: 'Lost'
    };

    return labels[status] || status;
  }

  return {
    getCurrencySymbol,
    formatMoney,
    escapeHtml,
    getStatusLabel
  };
})();
