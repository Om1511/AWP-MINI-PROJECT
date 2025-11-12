(function(){
  const LS_FEEDBACK = 'fb_items';
  const user = JSON.parse(sessionStorage.getItem('fb_current')||'null');
  if(!user){ window.location='index.html'; return; }

  const tbody = document.querySelector('#feedbackTable tbody');
  const statsEl = document.getElementById('stats');
  const search = document.getElementById('search');
  const filterCategory = document.getElementById('filterCategory');

  function load(){
    let items = JSON.parse(localStorage.getItem(LS_FEEDBACK) || '[]');
    return items;
  }
  function render(items){
    tbody.innerHTML='';
    items.forEach((it,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td><td>${it.name}</td><td>${it.email}</td><td>${it.category}</td><td>${it.rating}</td><td>${it.message.slice(0,120)}</td><td>${new Date(it.when).toLocaleString()}</td>`;
      tbody.appendChild(tr);
    });
    statsEl.textContent = `Showing ${items.length} feedback items. Signed in as ${user.name || user.email} (${user.role})`;
  }

  function refresh(){
    const all = load();
    const q = search.value.trim().toLowerCase();
    const cat = filterCategory.value;
    let filtered = all.filter(it=>{
      const text = (it.name+' '+it.email+' '+it.message).toLowerCase();
      return (!q || text.includes(q)) && (!cat || it.category===cat);
    });
    render(filtered);
  }

  document.getElementById('logout').addEventListener('click', ()=>{
    sessionStorage.removeItem('fb_current'); window.location='index.html';
  });

  search.addEventListener('input', refresh);
  filterCategory.addEventListener('change', refresh);

  
  refresh();
})();