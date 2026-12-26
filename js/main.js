document.addEventListener('DOMContentLoaded', () => {
  MN.router.register('dashboard', el => MN.modules.dashboard.render(el));
  MN.router.register('items', el => MN.modules.items.render(el));
  MN.router.register('logs', el => MN.modules.logs.render(el));
  MN.router.register('settings', el => MN.modules.settings.render(el));
  MN.app.init();
});
