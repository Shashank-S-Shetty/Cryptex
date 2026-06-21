document.getElementById('checkoutBtn').addEventListener('click', function (event) {
  event.preventDefault();

  // Get form fields
  const fullName = document.getElementById('fullName').value.trim();
  const email = document.getElementById('email').value.trim();
  const address = document.getElementById('address').value.trim();
  const city = document.getElementById('city').value.trim();
  const state = document.getElementById('state').value;
  const zipCode = document.getElementById('pinCode').value.trim();
  const cardNumber = document.getElementById('cardNumber').value.replace(/\s+/g, ''); // strip spaces
  const expDate = document.getElementById('expDate').value;
  const cvv = document.getElementById('cvv').value.trim();

  // Validate all fields
  if (!fullName || !email || !address || !city || !state || !zipCode) {
    alert('Please fill in all billing address fields.');
    return;
  }

  if (cardNumber.length !== 16) {
    alert('Please enter a valid 16-digit card number.');
    return;
  }

  if (!expDate) {
    alert('Please enter the card expiry date.');
    return;
  }

  if (!/^\d{3}$/.test(cvv)) {
    alert('Please enter a valid 3-digit CVV.');
    return;
  }

  // Show success message
  document.getElementById('successMessage').style.display = 'block';

  // Signal to the main page that payment is complete
  localStorage.setItem("paymentComplete", "true");

  // Generate and download PDF receipt using jsPDF
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.setFontSize(22);
  doc.setTextColor(40, 116, 240);
  doc.text('Payment Receipt', 105, 20, { align: 'center' });

  doc.setFontSize(16);
  doc.setTextColor(0);
  doc.text('---------------------------', 105, 30, { align: 'center' });

  doc.setFontSize(14);
  doc.setFont('times', 'bold');
  doc.text(`Full Name: ${fullName}`, 10, 50);

  doc.setFont('times', 'normal');
  doc.text(`Email: ${email}`, 10, 60);
  doc.text(`Address: ${address}, ${city}, ${state} - ${zipCode}`, 10, 70);
  doc.text(`Card Number: **** **** **** ${cardNumber.slice(-4)}`, 10, 80);
  doc.text(`Expiry Date: ${expDate}`, 10, 90);

  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text('Thank you for your payment!', 105, 130, { align: 'center' });

  // Set up the download receipt link
  const downloadLink = document.getElementById('downloadReceipt');
  downloadLink.href = doc.output('bloburl');
  downloadLink.download = 'Payment_Receipt.pdf';
});

// Auto-format card number with spaces after every 4 digits
document.getElementById('cardNumber').addEventListener('input', function (e) {
  let value = e.target.value.replace(/\s+/g, '');
  if (value.length > 16) value = value.slice(0, 16);
  let formattedValue = value.replace(/(.{4})/g, '$1 ');
  e.target.value = formattedValue.trim();
});

function redirecthome() {
  window.location.href = '../index_main.html';
}
