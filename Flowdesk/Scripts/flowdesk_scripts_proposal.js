window.FlowDeskProposal = (() => {
  const { formatMoney } = window.FlowDeskUtils;

  function calculateDealValue(formElements) {
    const units = Number(formElements.units.value || 0);
    const rate = Number(formElements.rate.value || 0);
    const urgency = Number(formElements.urgency.value || 1);
    const currency = formElements.currency.value;
    const total = Math.round(units * rate * urgency);

    return {
      total,
      formatted: formatMoney(total, currency),
      formula: `${units} × ${rate} × ${urgency}`
    };
  }

  function buildProposalText(formElements) {
    const pricing = calculateDealValue(formElements);
    const clientName = formElements.clientName.value.trim() || 'Client';
    const serviceType = formElements.serviceType.value;
    const units = Number(formElements.units.value || 0);
    const rate = Number(formElements.rate.value || 0);
    const urgencyLabel = formElements.urgency.options[formElements.urgency.selectedIndex].text;
    const currency = formElements.currency.value;
    const scope = formElements.scope.value.trim() || 'Detailed scope to be confirmed during the kickoff call.';

    return `FlowDesk proposal\n\nClient: ${clientName}\nService: ${serviceType}\nVolume: ${units} units\nRate: ${formatMoney(rate, currency)}\nPriority: ${urgencyLabel}\n\nIncluded scope:\n${scope}\n\nEstimated investment: ${pricing.formatted}\n\nTerms:\n- Work starts after final scope approval.\n- Reasonable feedback rounds are included.\n- Timeline depends on delivery priority and input readiness.\n\nIf this looks good, reply with approval and the next step can be scheduled.`;
  }

  function validateDeal(deal) {
    if (!deal.clientName) {
      alert('Please enter a client or company name.');
      return false;
    }

    if (!deal.units || !deal.rate) {
      alert('Please check units and rate.');
      return false;
    }

    return true;
  }

  return {
    calculateDealValue,
    buildProposalText,
    validateDeal
  };
})();
