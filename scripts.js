// Custom scripts for Elite Community Preparatory School
document.addEventListener('DOMContentLoaded', function(){
  // Set current year in footer
  const y = new Date().getFullYear();
  const el = document.getElementById('year');
  if(el) el.textContent = y;
  console.log('Elite School frontend ready');

  // Contact form handling (client-side only)
  const form = document.getElementById('contactForm');
  const alertWrap = document.getElementById('contactAlert');
  if(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      // basic validation
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !subject || !message){
        showAlert('Please complete all fields before sending.', 'warning');
        return;
      }
      // simple email check
      const emailRe = /^\S+@\S+\.\S+$/;
      if(!emailRe.test(email)){
        showAlert('Please enter a valid email address.', 'warning');
        return;
      }
      // simulate sending
      showAlert('Thank you — your message was sent locally. We will respond shortly.', 'success');
      form.reset();
    });
  }

  function showAlert(message, type){
    if(!alertWrap) return;
    alertWrap.innerHTML = `<div class="alert alert-${type} alert-dismissible" role="alert">${message}<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button></div>`;
  }
});
