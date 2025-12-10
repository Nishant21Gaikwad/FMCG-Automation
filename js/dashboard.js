// Dashboard JS - Render RFPs dynamically

document.addEventListener('DOMContentLoaded', function() {
  // Update KPIs
  updateKPIs();
  
  // Render RFP table
  renderRFPTable();
  
  // Update navigation links
  updateNavigation();
});

function updateKPIs() {
  // Calculate KPIs from rfpData
  const openRfps = rfpData.length;
  const dueSoon = rfpData.filter(rfp => {
    const dueDate = new Date(rfp.dueDate);
    const today = new Date();
    const daysUntilDue = Math.ceil((dueDate - today) / (1000 * 60 * 60 * 24));
    return daysUntilDue <= 7;
  }).length;
  
  // Update DOM
  document.getElementById('openRfps').textContent = openRfps;
  document.getElementById('dueSoon').textContent = dueSoon;
  document.getElementById('avgTime').textContent = '24h';
}

function renderRFPTable() {
  const tbody = document.getElementById('rfpTableBody');
  tbody.innerHTML = '';
  
  rfpData.forEach(rfp => {
    const row = document.createElement('tr');
    
    // Format date
    const dueDate = new Date(rfp.dueDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
    
    // Status badge class
    const statusClass = rfp.status === 'Pending' ? 'status-pending' : 'status-in-progress';
    
    row.innerHTML = `
      <td>${rfp.title}</td>
      <td>${dueDate}</td>
      <td><span class="status-badge ${statusClass}">${rfp.status}</span></td>
      <td>
        <button class="btn btn-primary" onclick="evaluateRFP(${rfp.id})">Evaluate</button>
      </td>
    `;
    
    tbody.appendChild(row);
  });
}

function evaluateRFP(rfpId) {
  // Store selected RFP ID in localStorage
  localStorage.setItem('selectedRfpId', rfpId);
  
  // Navigate to technical page
  window.location.href = `technical.html?id=${rfpId}`;
}

function updateNavigation() {
  const selectedId = localStorage.getItem('selectedRfpId');
  
  if (selectedId) {
    document.getElementById('technicalLink').href = `technical.html?id=${selectedId}`;
    document.getElementById('pricingLink').href = `pricing.html`;
    document.getElementById('proposalLink').href = `proposal.html`;
  } else {
    // Disable links if no RFP selected
    document.getElementById('technicalLink').style.opacity = '0.5';
    document.getElementById('pricingLink').style.opacity = '0.5';
    document.getElementById('proposalLink').style.opacity = '0.5';
  }
}
