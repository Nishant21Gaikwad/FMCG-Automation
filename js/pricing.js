// Pricing JS - Calculate pricing dynamically

document.addEventListener('DOMContentLoaded', function() {
  // Load RFP and SKU information
  loadRFPInfo();
  
  // Load pricing data from data.js
  loadPricingData();
  
  // Calculate initial total
  calculateTotal();
});

function loadRFPInfo() {
  // Get RFP ID from localStorage
  const rfpId = localStorage.getItem('selectedRfpId');
  
  if (rfpId) {
    const rfp = rfpData.find(r => r.id === parseInt(rfpId));
    if (rfp) {
      document.getElementById('rfpTitle').textContent = rfp.title;
    }
  }
  
  // Get selected SKU from localStorage
  const selectedSku = localStorage.getItem('selectedSku');
  if (selectedSku) {
    const sku = JSON.parse(selectedSku);
    document.getElementById('selectedSku').textContent = `${sku.sku} (${sku.match}% match)`;
  }
}

function loadPricingData() {
  // Populate form fields with data from data.js
  document.getElementById('quantity').value = pricing.quantity;
  document.getElementById('unitPrice').value = pricing.unitPrice;
  document.getElementById('testCost').value = pricing.testCost;
}

function calculateTotal() {
  // Get input values
  const quantity = parseFloat(document.getElementById('quantity').value) || 0;
  const unitPrice = parseFloat(document.getElementById('unitPrice').value) || 0;
  const testCost = parseFloat(document.getElementById('testCost').value) || 0;
  
  // Calculate material total
  const materialTotal = quantity * unitPrice;
  
  // Calculate total bid
  const totalBid = materialTotal + testCost;
  
  // Update display
  document.getElementById('materialTotal').textContent = formatCurrency(materialTotal);
  document.getElementById('testingCost').textContent = formatCurrency(testCost);
  document.getElementById('totalBid').textContent = formatCurrency(totalBid);
  
  // Store in localStorage for proposal page
  localStorage.setItem('pricingData', JSON.stringify({
    quantity: quantity,
    unitPrice: unitPrice,
    testCost: testCost,
    materialTotal: materialTotal,
    totalBid: totalBid
  }));
}

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function generateProposal() {
  // Save current pricing and navigate to proposal page
  calculateTotal();
  window.location.href = 'proposal.html';
}
