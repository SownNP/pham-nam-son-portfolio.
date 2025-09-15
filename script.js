function submitForm(e){
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = '✅ Đã ghi nhận! (Demo không gửi thật)';
  return false;
}
document.getElementById('year').textContent = new Date().getFullYear();
