// Applies the stored theme before the page first paints, so a dark page
// never flashes light. Same rule as useTheme in @hivy/ui (lib/theme.ts):
// a chosen theme if it is one we have, otherwise the device setting (dark or
// light). Light is the default and needs no attribute. Keep THEMES in step
// with THEMES in @hivy/design-system (scales.ts).
;(function () {
  var THEMES = ['light', 'dark', 'gotham']
  try {
    var choice = window.localStorage.getItem('hivy-theme')
    var theme =
      THEMES.indexOf(choice) !== -1 ? choice : window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    if (theme !== 'light') document.documentElement.dataset.theme = theme
  } catch (error) {
    // Storage blocked: stay light until the app loads.
  }
})()
