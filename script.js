const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw0zAPH5bhsRSV5WHTiqwysHstT0t7UuxuihInl_QfsvstUdja8gl1mkgfyXCkam4ho/exec';
const form = document.getElementById('leadForm');
const statusText = document.getElementById('status');
const button = form.querySelector('button');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const lead = Object.fromEntries(new FormData(form));

  // Only accept known campaign sources, so the dashboard stays clean
  const source = new URLSearchParams(location.search).get('utm_source');
  lead.source = ['linkedin', 'email'].includes(source) ? source : 'direct';
  lead.submittedAt = new Date().toISOString();

  button.disabled = true;
  statusText.textContent = 'Sending...';
  try {
    const response = await fetch(SCRIPT_URL, { method: 'POST', body: new URLSearchParams(lead) });
    const result = await response.json();
    if (!result.ok) throw new Error('Lead was not saved');
    statusText.textContent = 'Request received.';
    form.reset();
  } catch (error) {
    console.error(error);
    statusText.textContent = 'Could not send your request. Please try again later.';
  } finally {
    button.disabled = false;
  }
});
