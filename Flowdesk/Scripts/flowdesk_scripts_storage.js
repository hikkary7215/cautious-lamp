window.FlowDeskStorage = (() => {
  const STORAGE_KEY = 'flowdesk_saas_dashboard_v1';

  function loadDeals() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveDeals(deals) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
  }

  function clearDeals() {
    localStorage.removeItem(STORAGE_KEY);
  }

  function exportDeals(deals) {
    const blob = new Blob([JSON.stringify(deals, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = 'flowdesk-deals.json';
    link.click();

    URL.revokeObjectURL(url);
  }

  function importDealsFromFile(file, onSuccess, onError) {
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (!Array.isArray(parsed)) throw new Error('Invalid JSON structure');
        onSuccess(parsed);
      } catch {
        onError();
      }
    };

    reader.readAsText(file);
  }

  return {
    loadDeals,
    saveDeals,
    clearDeals,
    exportDeals,
    importDealsFromFile
  };
})();
