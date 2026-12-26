const MN = window.MN || {};
MN.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    MN.router.init();
  },
  applyTheme() {
    let t = MN.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = MN.storage.getSettings(); s.theme = theme; MN.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    MN.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for MeetingNotes' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    MN.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    MN.utils.toast('Sample data loaded', 'success');
    MN.router.navigate('dashboard');
  }
};
window.MN = MN;
