window.FlowDeskDeals = (() => {
  const { formatMoney, escapeHtml, getStatusLabel } = window.FlowDeskUtils;

  function createDealFromForm(formElements) {
    return {
      id: crypto.randomUUID(),
      clientName: formElements.clientName.value.trim(),
      serviceType: formElements.serviceType.value,
      units: Number(formElements.units.value || 0),
      rate: Number(formElements.rate.value || 0),
      currency: formElements.currency.value,
      urgency: Number(formElements.urgency.value || 1),
      status: formElements.status.value,
      scope: formElements.scope.value.trim(),
      createdAt: new Date().toLocaleString('en-US')
    };
  }

  function renderDealsTable(deals, tableBody, query) {
    const normalizedQuery = query.trim().toLowerCase();
    const filteredDeals = deals.filter((deal) => {
      const value = `${deal.clientName} ${deal.serviceType} ${deal.scope}`.toLowerCase();
      return value.includes(normalizedQuery);
    });

    if (!filteredDeals.length) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="6">No deals saved yet. Add your first one from the proposal builder.</td>
        </tr>
      `;
      return;
    }

    tableBody.innerHTML = filteredDeals
      .map(
        (deal) => `
          <tr>
            <td>${escapeHtml(deal.clientName)}</td>
            <td>${escapeHtml(deal.serviceType)}</td>
            <td>${formatMoney(deal.total, deal.currency)}</td>
            <td><span class="status-chip ${deal.status}">${getStatusLabel(deal.status)}</span></td>
            <td>${escapeHtml(deal.createdAt)}</td>
            <td><button class="table-action-btn" onclick="deleteDeal('${deal.id}')">Delete</button></td>
          </tr>
        `
      )
      .join('');
  }

  function calculateStats(deals, fallbackCurrency) {
    const openDeals = deals.filter((deal) => deal.status === 'new' || deal.status === 'negotiation');
    const wonDeals = deals.filter((deal) => deal.status === 'won');
    const pipelineTotal = openDeals.reduce((sum, deal) => sum + deal.total, 0);
    const average = deals.length ? Math.round(deals.reduce((sum, deal) => sum + deal.total, 0) / deals.length) : 0;
    const primaryCurrency = deals[0]?.currency || fallbackCurrency;

    return {
      openDealsCount: openDeals.length,
      wonDealsCount: wonDeals.length,
      pipelineTotal,
      average,
      primaryCurrency
    };
  }

  return {
    createDealFromForm,
    renderDealsTable,
    calculateStats
  };
})();
