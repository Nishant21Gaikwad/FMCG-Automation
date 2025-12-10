// Proposal JS - Generate PDF using jsPDF

document.addEventListener('DOMContentLoaded', function() {
  // Set generated date
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  document.getElementById('generatedDate').textContent = today;
  
  // Load all data and populate proposal
  loadProposalData();
});

function loadProposalData() {
  // Get RFP information
  const rfpId = localStorage.getItem('selectedRfpId');
  if (rfpId) {
    const rfp = rfpData.find(r => r.id === parseInt(rfpId));
    if (rfp) {
      document.getElementById('proposalRfpTitle').textContent = rfp.title;
      document.getElementById('proposalRfpId').textContent = `RFP-${rfp.id}`;
      
      const dueDate = new Date(rfp.dueDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      document.getElementById('proposalDueDate').textContent = dueDate;
      document.getElementById('proposalStatus').textContent = rfp.status;
    }
  }
  
  // Get selected SKU
  const selectedSkuData = localStorage.getItem('selectedSku');
  if (selectedSkuData) {
    const sku = JSON.parse(selectedSkuData);
    document.getElementById('proposalSku').textContent = sku.sku;
    document.getElementById('proposalMatch').textContent = `${sku.match}%`;
  }
  
  // Load technical specifications
  loadTechnicalSpecs();
  
  // Load pricing data
  loadPricingData();
}

function loadTechnicalSpecs() {
  const specsTable = document.getElementById('proposalSpecs');
  specsTable.innerHTML = '';
  
  for (const [key, value] of Object.entries(specs)) {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; font-weight: 600; color: #666;">
        ${capitalizeFirst(key)}:
      </td>
      <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; color: #1a1a2e;">
        ${value}
      </td>
    `;
    specsTable.appendChild(row);
  }
}

function loadPricingData() {
  const pricingDataStr = localStorage.getItem('pricingData');
  if (pricingDataStr) {
    const pricingData = JSON.parse(pricingDataStr);
    
    const pricingTable = document.getElementById('proposalPricing');
    pricingTable.innerHTML = `
      <tr>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; font-weight: 600; color: #666;">
          Quantity:
        </td>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; color: #1a1a2e;">
          ${pricingData.quantity.toLocaleString()} meters
        </td>
      </tr>
      <tr>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; font-weight: 600; color: #666;">
          Unit Price:
        </td>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; color: #1a1a2e;">
          ${formatCurrency(pricingData.unitPrice)}
        </td>
      </tr>
      <tr>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; font-weight: 600; color: #666;">
          Material Total:
        </td>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; color: #1a1a2e;">
          ${formatCurrency(pricingData.materialTotal)}
        </td>
      </tr>
      <tr>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; font-weight: 600; color: #666;">
          Testing Cost:
        </td>
        <td style="padding: 0.8rem; border-bottom: 1px solid #e0e0e0; color: #1a1a2e;">
          ${formatCurrency(pricingData.testCost)}
        </td>
      </tr>
    `;
    
    document.getElementById('proposalTotalBid').textContent = formatCurrency(pricingData.totalBid);
  }
}

function formatCurrency(amount) {
  return '₹' + amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

function capitalizeFirst(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  // Get data from localStorage
  const rfpId = localStorage.getItem('selectedRfpId');
  const rfp = rfpData.find(r => r.id === parseInt(rfpId));
  const selectedSkuData = JSON.parse(localStorage.getItem('selectedSku'));
  const pricingData = JSON.parse(localStorage.getItem('pricingData'));
  
  // PDF Configuration
  const pageWidth = doc.internal.pageSize.width;
  const pageHeight = doc.internal.pageSize.height;
  const margin = 15;
  const contentWidth = pageWidth - (2 * margin);
  let yPosition = 15;
  
  // Helper function to add background box
  const addBox = (x, y, width, height, color) => {
    doc.setFillColor(color);
    doc.rect(x, y, width, height, 'F');
  };
  
  // Simple Header
  doc.setTextColor(26, 26, 46);
  doc.setFontSize(20);
  doc.setFont(undefined, 'bold');
  doc.text('RFP PROPOSAL DOCUMENT', pageWidth / 2, yPosition, { align: 'center' });
  
  yPosition += 8;
  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(100, 100, 100);
  doc.text('Asian Paints Tendering System', pageWidth / 2, yPosition, { align: 'center' });
  
  yPosition += 5;
  const today = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.setFontSize(9);
  doc.text(`Generated: ${today}`, pageWidth / 2, yPosition, { align: 'center' });
  
  // Divider line
  yPosition += 6;
  doc.setDrawColor(26, 26, 46);
  doc.setLineWidth(0.5);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  
  // Reset text color
  doc.setTextColor(0, 0, 0);
  yPosition += 10;
  
  // RFP Information Section
  addBox(margin, yPosition, contentWidth, 8, '#f5f5f5');
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(26, 26, 46);
  doc.text('RFP INFORMATION', margin + 3, yPosition + 5.5);
  
  yPosition += 12;
  doc.setFontSize(10);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(0, 0, 0);
  
  // Two-column layout for RFP info
  const col1X = margin + 5;
  const col2X = pageWidth / 2 + 5;
  
  doc.setFont(undefined, 'bold');
  doc.text('RFP Title:', col1X, yPosition);
  doc.setFont(undefined, 'normal');
  const titleLines = doc.splitTextToSize(rfp.title, (pageWidth / 2) - margin - 10);
  doc.text(titleLines, col1X, yPosition + 5);
  
  doc.setFont(undefined, 'bold');
  doc.text('RFP ID:', col2X, yPosition);
  doc.setFont(undefined, 'normal');
  doc.text(`RFP-${rfp.id}`, col2X, yPosition + 5);
  
  yPosition += 15;
  
  doc.setFont(undefined, 'bold');
  doc.text('Due Date:', col1X, yPosition);
  doc.setFont(undefined, 'normal');
  const dueDate = new Date(rfp.dueDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  doc.text(dueDate, col1X, yPosition + 5);
  
  doc.setFont(undefined, 'bold');
  doc.text('Status:', col2X, yPosition);
  doc.setFont(undefined, 'normal');
  doc.text(rfp.status, col2X, yPosition + 5);
  
  yPosition += 15;
  
  // Divider line
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  
  yPosition += 8;
  
  // SKU Selection Section
  addBox(margin, yPosition, contentWidth, 8, '#f5f5f5');
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(26, 26, 46);
  doc.text('SELECTED PRODUCT SKU', margin + 3, yPosition + 5.5);
  
  yPosition += 12;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  doc.setFont(undefined, 'bold');
  doc.text('SKU Code:', col1X, yPosition);
  doc.setFont(undefined, 'normal');
  doc.text(selectedSkuData.sku, col1X, yPosition + 5);
  
  doc.setFont(undefined, 'bold');
  doc.text('Match Score:', col2X, yPosition);
  doc.setFont(undefined, 'normal');
  doc.setTextColor(40, 167, 69); // Green
  doc.setFontSize(12);
  doc.setFont(undefined, 'bold');
  doc.text(`${selectedSkuData.match}%`, col2X, yPosition + 5);
  
  doc.setTextColor(0, 0, 0);
  doc.setFontSize(10);
  
  yPosition += 15;
  
  // Divider line
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  
  yPosition += 8;
  
  // Technical Specifications Section
  addBox(margin, yPosition, contentWidth, 8, '#f5f5f5');
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(26, 26, 46);
  doc.text('TECHNICAL SPECIFICATIONS', margin + 3, yPosition + 5.5);
  
  yPosition += 12;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  // Table format for specs
  const specEntries = Object.entries(specs);
  let specIndex = 0;
  
  for (let i = 0; i < specEntries.length; i += 2) {
    const [key1, value1] = specEntries[i];
    
    doc.setFont(undefined, 'bold');
    doc.text(`${capitalizeFirst(key1)}:`, col1X, yPosition);
    doc.setFont(undefined, 'normal');
    doc.text(value1, col1X, yPosition + 5);
    
    if (i + 1 < specEntries.length) {
      const [key2, value2] = specEntries[i + 1];
      doc.setFont(undefined, 'bold');
      doc.text(`${capitalizeFirst(key2)}:`, col2X, yPosition);
      doc.setFont(undefined, 'normal');
      doc.text(value2, col2X, yPosition + 5);
    }
    
    yPosition += 12;
  }
  
  yPosition += 3;
  
  // Divider line
  doc.setDrawColor(200, 200, 200);
  doc.line(margin, yPosition, pageWidth - margin, yPosition);
  
  yPosition += 8;
  
  // Pricing Section
  addBox(margin, yPosition, contentWidth, 8, '#f5f5f5');
  doc.setFontSize(14);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(26, 26, 46);
  doc.text('PRICING BREAKDOWN', margin + 3, yPosition + 5.5);
  
  yPosition += 12;
  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  
  // Pricing table
  const tableStartY = yPosition;
  const rowHeight = 8;
  const col1Width = contentWidth * 0.6;
  const col2Width = contentWidth * 0.4;
  
  // Table headers
  doc.setFillColor(240, 240, 240);
  doc.rect(margin, yPosition, col1Width, rowHeight, 'F');
  doc.rect(margin + col1Width, yPosition, col2Width, rowHeight, 'F');
  
  doc.setFont(undefined, 'bold');
  doc.text('Description', margin + 3, yPosition + 5.5);
  doc.text('Amount', margin + col1Width + 3, yPosition + 5.5);
  
  yPosition += rowHeight;
  
  // Table rows
  const pricingRows = [
    { label: 'Quantity', value: `${pricingData.quantity.toLocaleString()} meters` },
    { label: 'Unit Price', value: formatCurrency(pricingData.unitPrice) },
    { label: 'Material Total', value: formatCurrency(pricingData.materialTotal) },
    { label: 'Testing Cost', value: formatCurrency(pricingData.testCost) }
  ];
  
  doc.setFont(undefined, 'normal');
  pricingRows.forEach((row, index) => {
    if (index % 2 === 0) {
      doc.setFillColor(250, 250, 250);
      doc.rect(margin, yPosition, contentWidth, rowHeight, 'F');
    }
    
    doc.setFont(undefined, 'bold');
    doc.text(row.label, margin + 3, yPosition + 5.5);
    doc.setFont(undefined, 'normal');
    doc.text(row.value, margin + col1Width + 3, yPosition + 5.5);
    
    yPosition += rowHeight;
  });
  
  // Total row with highlight
  yPosition += 2;
  addBox(margin, yPosition, contentWidth, rowHeight + 2, '#fffef0');
  doc.setDrawColor(255, 213, 0);
  doc.setLineWidth(1);
  doc.rect(margin, yPosition, contentWidth, rowHeight + 2);
  
  doc.setFontSize(12);
  doc.setFont(undefined, 'bold');
  doc.setTextColor(26, 26, 46);
  doc.text('TOTAL BID VALUE', margin + 3, yPosition + 6.5);
  doc.text(formatCurrency(pricingData.totalBid), margin + col1Width + 3, yPosition + 6.5);
  
  // Footer
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.3);
  doc.line(margin, pageHeight - 25, pageWidth - margin, pageHeight - 25);
  
  doc.setFontSize(8);
  doc.setFont(undefined, 'italic');
  doc.setTextColor(100, 100, 100);
  doc.text('This document is auto-generated by RFP Automation System', pageWidth / 2, pageHeight - 18, { align: 'center' });
  doc.text('© 2025 Asian Paints Tendering | All Rights Reserved', pageWidth / 2, pageHeight - 13, { align: 'center' });
  
  // Page number
  doc.setFont(undefined, 'normal');
  doc.text('Page 1 of 1', pageWidth - margin - 15, pageHeight - 10);
  
  // Save PDF
  doc.save(`Proposal_RFP_${rfpId}.pdf`);
  
  // Show success message
  alert('Professional PDF proposal generated successfully!');
}
