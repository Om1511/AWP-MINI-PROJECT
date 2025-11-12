// Simple client-side feedback system (localStorage-based)
// Default admin credentials are created on first run.
(function(){
  const ADMIN_EMAIL = 'admin@gmail.com';
  const ADMIN_PASS = 'admin123';
  const LS_USERS = 'fb_users';
  const LS_FEEDBACK = 'fb_items';
  // ensure admin user exists
  let users = JSON.parse(localStorage.getItem(LS_USERS) || '[]');
  if(!users.find(u=>u.email===ADMIN_EMAIL)){
    users.push({email:ADMIN_EMAIL, password:ADMIN_PASS, role:'admin', name:'Administrator'});
    localStorage.setItem(LS_USERS, JSON.stringify(users));
  }

  const loginForm = document.getElementById('loginForm');
  const guestBtn = document.getElementById('guestBtn');
  const feedbackForm = document.getElementById('feedbackForm');
  const status = document.getElementById('status');

  loginForm.addEventListener('submit', e=>{
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    let users = JSON.parse(localStorage.getItem(LS_USERS) || '[]');
    const user = users.find(u=>u.email===email && u.password===password);
    if(user){
      sessionStorage.setItem('fb_current', JSON.stringify(user));
      window.location = 'dashboard.html';
    } else {
      status.textContent = 'Invalid credentials — try admin@gmail.com / admin123';
      status.style.color = 'crimson';
    }
  });

  guestBtn.addEventListener('click', ()=>{
    sessionStorage.setItem('fb_current', JSON.stringify({email:'guest', name:'Guest', role:'guest'}));
    window.location = 'dashboard.html';
  });

  feedbackForm.addEventListener('submit', e=>{
    e.preventDefault();
    const name = document.getElementById('name').value || 'Anonymous';
    const email = document.getElementById('femail').value || '';
    const category = document.getElementById('category').value;
    const rating = Number(document.getElementById('rating').value);
    const message = document.getElementById('message').value || '';
    const when = new Date().toISOString();
    const item = {name,email,category,rating,message,when,id:Date.now()};

    let items = JSON.parse(localStorage.getItem(LS_FEEDBACK) || '[]');
    items.unshift(item);
    localStorage.setItem(LS_FEEDBACK, JSON.stringify(items));
    status.textContent = 'Thanks — feedback saved locally.';
    feedbackForm.reset();
    setTimeout(()=>status.textContent='',3000);
  });

  document.getElementById('exportJSON').addEventListener('click', ()=>{
    const items = JSON.parse(localStorage.getItem(LS_FEEDBACK) || '[]');
    const blob = new Blob([JSON.stringify(items, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'feedback_export.json'; a.click();
    URL.revokeObjectURL(url);
  });
})();