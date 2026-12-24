// Run in the document head so the saved theme is applied before content paints.
(function () {
  var preference = 'dark'; // the site opens dark until a visitor chooses light
  try {
    var saved = localStorage.getItem('sethpratt-theme');
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch (_) {
    // Private browsing/storage restrictions should not prevent theme changes.
  }
  document.documentElement.classList.toggle('dark', preference === 'dark');
  document.documentElement.dataset.themePreference = preference;
})();
