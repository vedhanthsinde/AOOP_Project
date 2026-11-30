import { formatCurrency, formatDateTime } from './formatters';

/**
 * Exports an array of transactions to a CSV file and triggers automatic browser download.
 */
export const exportTransactionsToCSV = (transactions, filename = 'PaySmart_Transactions.csv') => {
  if (!transactions || transactions.length === 0) {
    alert('No transactions available to export.');
    return;
  }

  const headers = [
    'Reference Number',
    'Date & Time',
    'Type',
    'Direction',
    'Counterparty',
    'Amount (INR)',
    'Status',
    'Description',
    'Sender Wallet',
    'Receiver Wallet'
  ];

  const rows = transactions.map((tx) => [
    `"${tx.referenceNumber || ''}"`,
    `"${formatDateTime(tx.createdAt)}"`,
    `"${tx.transactionType || ''}"`,
    `"${tx.direction || ''}"`,
    `"${(tx.counterpartyName || '').replace(/"/g, '""')}"`,
    `"${tx.amount || 0}"`,
    `"${tx.status || ''}"`,
    `"${(tx.description || '').replace(/"/g, '""')}"`,
    `"${tx.senderWalletNumber || ''}"`,
    `"${tx.receiverWalletNumber || ''}"`
  ]);

  const csvContent = [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Triggers a native print dialogue formatted for an individual transaction receipt.
 */
export const printTransactionReceipt = (tx) => {
  const printWindow = window.open('', '_blank', 'width=650,height=800');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>PaySmart Receipt - ${tx.referenceNumber}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 40px; color: #111827; }
          .header { text-align: center; border-bottom: 2px dashed #E2E8F0; padding-bottom: 20px; margin-bottom: 25px; }
          .logo { font-size: 26px; font-weight: 800; color: #635BFF; letter-spacing: -0.5px; }
          .title { font-size: 14px; color: #64748B; margin-top: 5px; text-transform: uppercase; letter-spacing: 1px; }
          .amount-box { text-align: center; background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 12px; padding: 20px; margin-bottom: 30px; }
          .amount { font-size: 32px; font-weight: 700; color: #111827; }
          .status { display: inline-block; padding: 4px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; background: #ECFDF5; color: #10B981; margin-top: 8px; }
          .details { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
          .details td { padding: 12px 0; border-bottom: 1px solid #F1F5F9; font-size: 14px; }
          .details td.label { color: #64748B; width: 40%; }
          .details td.value { font-weight: 600; color: #1E293B; text-align: right; }
          .footer { text-align: center; font-size: 12px; color: #94A3B8; margin-top: 40px; border-top: 1px solid #E2E8F0; padding-top: 20px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="logo">PaySmart</div>
          <div class="title">Official Transaction Receipt</div>
        </div>
        <div class="amount-box">
          <div class="amount">${formatCurrency(tx.amount)}</div>
          <div class="status">${tx.status}</div>
        </div>
        <table class="details">
          <tr>
            <td class="label">Reference Number</td>
            <td class="value">${tx.referenceNumber}</td>
          </tr>
          <tr>
            <td class="label">Date & Time</td>
            <td class="value">${formatDateTime(tx.createdAt)}</td>
          </tr>
          <tr>
            <td class="label">Transaction Type</td>
            <td class="value">${tx.transactionType}</td>
          </tr>
          <tr>
            <td class="label">Transfer Direction</td>
            <td class="value">${tx.direction}</td>
          </tr>
          <tr>
            <td class="label">Counterparty</td>
            <td class="value">${tx.counterpartyName || 'N/A'}</td>
          </tr>
          <tr>
            <td class="label">Sender Wallet</td>
            <td class="value">${tx.senderWalletNumber || 'External / Bank'}</td>
          </tr>
          <tr>
            <td class="label">Receiver Wallet</td>
            <td class="value">${tx.receiverWalletNumber || 'N/A'}</td>
          </tr>
          <tr>
            <td class="label">Note / Description</td>
            <td class="value">${tx.description || '-'}</td>
          </tr>
        </table>
        <div class="footer">
          <p>This is a computer-generated transaction record for simulated demonstration.</p>
          <p>PaySmart Digital Wallet Platform &copy; ${new Date().getFullYear()}</p>
        </div>
        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
