document.querySelector('#year').textContent = new Date().getFullYear();

document.querySelector('#contact-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const values = Object.fromEntries(new FormData(form).entries());
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || 'Not provided'}`,
    `Address: ${values.address.trim() || 'Not provided'}`,
    '',
    values.message.trim(),
  ].join('\n');

  const subject = `DHN Solutions inquiry: ${values.subject.trim()}`;
  const email = `mailto:info@dhnsolutionsllc.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.querySelector('#form-status').textContent = 'Your email draft is ready. Send it from your email app to finish.';
  window.location.href = email;
});
