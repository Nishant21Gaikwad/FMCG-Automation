// Technical JS - Display specs and SKU matches

let selectedSku = null;

document.addEventListener('DOMContentLoaded', function() {
  // Get RFP ID from URL or localStorage
  const urlParams = new URLSearchParams(window.location.search);
  const rfpId = urlParams.get('id') || localStorage.getItem('selectedRfpId');
  
  if (rfpId) {
    // Find RFP data
    const rfp = rfpData.find(r => r.id === parseInt(rfpId));
    
    if (rfp) {
      document.getElementById('rfpTitle').textContent = rfp.title;
      localStorage.setItem('selectedRfpId', rfpId);
    }
  }
  
  // Render technical specifications
  renderSpecs();
  
  // Render SKU matches
  renderSKUMatches();
});

function renderSpecs() {
  const specsList = document.getElementById('specsList');
  specsList.innerHTML = '';
  
  // Convert specs object to list items
  for (const [key, value] of Object.entries(specs)) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="spec-label">${capitalizeFirst(key)}:</span>
      <span class="spec-value">${value}</span>
    `;
    specsList.appendChild(li);
  }
}

function renderSKUMatches() {
  const skuContainer = document.getElementById('skuContainer');
  skuContainer.innerHTML = '';
  
  skuMatches.forEach((sku, index) => {
    const skuCard = document.createElement('div');
    skuCard.className = 'sku-card';
    skuCard.id = `sku-${index}`;
    
    // Auto-select the first (best match) SKU
    if (index === 0) {
      skuCard.classList.add('selected');
      selectedSku = sku;
      localStorage.setItem('selectedSku', JSON.stringify(sku));
    }
    
    skuCard.innerHTML = `
      <div class="sku-name">${sku.sku}</div>
      <div class="sku-match">${sku.match}%</div>
      <div style="margin-top: 0.5rem; color: #666; font-size: 0.9rem;">Match Score</div>
    `;
    
    skuCard.onclick = () => selectSKU(sku, index);
    
    skuContainer.appendChild(skuCard);
  });
}

function selectSKU(sku, index) {
  // Remove previous selection
  document.querySelectorAll('.sku-card').forEach(card => {
    card.classList.remove('selected');
  });
  
  // Add selection to clicked card
  document.getElementById(`sku-${index}`).classList.add('selected');
  
  // Store selected SKU
  selectedSku = sku;
  localStorage.setItem('selectedSku', JSON.stringify(sku));
}

function proceedToPricing() {
  if (!selectedSku) {
    alert('Please select a SKU before proceeding');
    return;
  }
  
  window.location.href = 'pricing.html';
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
