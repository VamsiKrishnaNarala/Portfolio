// Lists your newest public repositories.
fetch('https://api.github.com/users/VamsiKrishnaNarala/repos?sort=pushed&per_page=100')
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(repos => {
    const list = repos.filter(r => !r.fork && !['VamsiKrishnaNarala', 'Portfolio'].includes(r.name)).slice(0, 5);
    if (!list.length) return;
    document.getElementById('repos').replaceChildren(...list.map(r => {
      const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('span');
      a.href = r.html_url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = r.name;
      s.textContent = r.description || r.language || '';
      li.append(a, s);
      return li;
    }));
  })
  .catch(() => {});
