document.getElementById('y').textContent = new Date().getFullYear();

const referralForm = document.getElementById('referral-email');
if (referralForm) {
  referralForm.hidden = false;
  referralForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = new FormData(referralForm);
    const friendEmail = fields.get('friendEmail').trim();
    const lines = [
      'Hello Lamb Co. Cleaning,',
      '',
      'I would like to refer a friend.',
      '',
      'My name is ' + fields.get('name').trim(),
      'My email is ' + fields.get('email').trim(),
      'My friend is ' + fields.get('friend').trim(),
    ];
    if (friendEmail) lines.push('My friend’s email is ' + friendEmail);
    const body = encodeURIComponent(lines.join('\r\n'));
    window.location.href = 'mailto:lambcocleaningco@gmail.com?subject=Lamb%20Co.%20referral&body=' + body;
  });
}
