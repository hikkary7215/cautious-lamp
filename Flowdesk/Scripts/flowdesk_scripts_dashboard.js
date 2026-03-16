document.addEventListener('DOMContentLoaded', () => {
  const { formatMoney } = window.FlowDeskUtils;
  const { loadDeals, saveDeals, exportDeals, importDealsFromFile } = window.FlowDeskStorage;
  const { calculateDealValue, buildProposalText, validateDeal } = window.FlowDeskProposal;
  const { createDealFromForm, renderDealsTable, calculateStats } = window.FlowDeskDeals;

  const elements = {
    clientName: document.getElementById('clientName'),
    serviceType: document.getElementById('serviceType'),
    units: document.getElementById('units'),
    rate: document.getElementById('rate'),
    currency: document.getElementById('currency'),
    urgency: document.getElementById('urgency'),
    status: document.getElementById('status'),
    scope: document.getElementById('scope'),
    searchInput: document.getElementById('searchInput'),
    dealsTable: document.getElementById('dealsTable'),
    proposalOutput: document.getElementById('proposalOutput'),
    priceOutput: document.getElementById('priceOutput'),
    formulaOutput: document.getElementById('formulaOutput'),
    pipelineSum: document.getElementById('pipelineSum'),
    openDeals: document.getElementById('openDeals'),
    wonDeals: document.getElementById('wonDeals'),
    avgDealValue: document.getElementById('avgDealValue'),
    importJsonInput: document.getElementById('importJsonInput')
  };

  const buttons = {
    calculate: document.getElementById('calculateBtn'),
    generate: document.getElementById('generateBtn'),
    save: document.getElementById('saveDealBtn'),
    reset: document.getElementById('resetBtn'),
    copy: document.getElementById('copyProposalBtn'),
    clearAll: document.getElementById('clearStorageBtn'),
    export: document.getElementById('exportJsonBtn')
  };

  let deals = loadDeals();

  function getFormElements() {
    return {
      clientName: elements.clientName,
      serviceType: elements.serviceType,
      units: elements.units,
      rate: elements.rate,
      currency: elements.currency,
      urgency: elements.urgency,
      status: elements.status,
      scope: elements.scope
    };
  }

  function updatePricingUI() {
    const result = calculateDealValue(getFormElements());
    elements.priceOutput.textContent = result.formatted;
    elements.formulaOutput.textContent = result.formula;
    return result;
  }

  function generateProposal() {
    const proposal = buildProposalText(getFormElements());
    elements.proposalOutput.textContent = proposal;
    updatePricingUI();
    return proposal;
  }

  function updateStatsUI() {
    const stats = calculateStats(deals, elements.currency.value);
    elements.pipelineSum.textContent = formatMoney(stats.pipelineTotal, stats.primaryCurrency);
    elements.openDeals.textContent = stats.openDealsCount;
    elements.wonDeals.textContent = stats.wonDealsCount;
    elements.avgDealValue.textContent = formatMoney(stats.average, stats.primaryCurrency);
  }

  function renderDeals() {
    renderDealsTable(deals, elements.dealsTable, elements.searchInput.value);
  }

  function persistDeals() {
    saveDeals(deals);
    renderDeals();
    updateStatsUI();
  }

  function saveDealHandler() {
    const deal = createDealFromForm(getFormElements());
    deal.total = updatePricingUI().total;

    if (!validateDeal(deal)) return;

    deals.unshift(deal);
    persistDeals();
    generateProposal();
    alert('Deal saved successfully.');
  }

  function deleteDealHandler(id) {
    deals = deals.filter((deal) => deal.id !== id);
    persistDeals();
  }

  function resetForm() {
    elements.clientName.value = '';
    elements.serviceType.value = 'Consulting sprint';
    elements.units.value = 12;
    elements.rate.value = 300;
    elements.currency.value = 'USD';
    elements.urgency.value = '1';
    elements.status.value = 'new';
    elements.scope.value = '';

    updatePricingUI();
    elements.proposalOutput.textContent = 'Click “Generate proposal” to create a polished offer you can send by email, chat or internal handoff.';
  }

  function copyProposal() {
    navigator.clipboard
      .writeText(elements.proposalOutput.textContent)
      .then(() => alert('Proposal copied to clipboard.'))
      .catch(() => alert('Could not copy the proposal.'));
  }

  function clearAllDeals() {
    if (!confirm('Delete all saved deals?')) return;

    deals = [];
    persistDeals();
  }

  function exportDealsHandler() {
    exportDeals(deals);
  }

  function importDealsHandler(event) {
    const file = event.target.files[0];

    importDealsFromFile(
      file,
      (parsedDeals) => {
        deals = parsedDeals;
        persistDeals();
        alert('Data imported successfully.');
      },
      () => {
        alert('Import failed. Please use a valid FlowDesk export file.');
      }
    );

    event.target.value = '';
  }

  function bindEvents() {
    buttons.calculate.addEventListener('click', updatePricingUI);
    buttons.generate.addEventListener('click', generateProposal);
    buttons.save.addEventListener('click', saveDealHandler);
    buttons.reset.addEventListener('click', resetForm);
    buttons.copy.addEventListener('click', copyProposal);
    buttons.clearAll.addEventListener('click', clearAllDeals);
    buttons.export.addEventListener('click', exportDealsHandler);

    elements.importJsonInput.addEventListener('change', importDealsHandler);
    elements.searchInput.addEventListener('input', renderDeals);

    ['units', 'rate', 'currency', 'urgency'].forEach((id) => {
      const node = document.getElementById(id);
      node.addEventListener('input', updatePricingUI);
      node.addEventListener('change', updatePricingUI);
    });
  }

  window.deleteDeal = deleteDealHandler;

  bindEvents();
  updatePricingUI();
  renderDeals();
  updateStatsUI();
});
