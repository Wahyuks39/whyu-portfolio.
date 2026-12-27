/* Preview UI only. Global comments and visitor totals need a real database. */
(() => {
  const form = document.getElementById('guestbookForm');
  const feedback = document.getElementById('guestbookFeedback');
  const count = document.getElementById('visitorCount');
  if (count) count.textContent = '—';
  if (!form || !feedback) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    feedback.textContent = 'tampilan sudah siap. komentar akan bisa dikirim setelah database dan moderasi admin dihubungkan.';
  });
})();
