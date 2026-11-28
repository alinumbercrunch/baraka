// The site ships no bundler. These files are classic scripts: works.js defines the
// shared surface and every page that needs it loads it first, so its top-level names
// are deliberately global and room.js reads them from there.
const BROWSER = {
  window: "readonly", document: "readonly", localStorage: "readonly",
  location: "readonly", navigator: "readonly", console: "readonly",
  setTimeout: "readonly", clearTimeout: "readonly", requestAnimationFrame: "readonly",
  matchMedia: "readonly", innerWidth: "readonly", innerHeight: "readonly",
  scrollY: "readonly", scrollTo: "readonly", getComputedStyle: "readonly",
  Event: "readonly", CSS: "readonly", history: "readonly", addEventListener: "readonly",
};
// what works.js publishes
const SHARED = Object.fromEntries(
  ["WORKS","ARTIST","mm","yen","byNo","page","hang","isObj","loadStore","saveStore",
   "loadPicks","togglePick","artistKey","tile"].map(n => [n, "readonly"]));

export default [
  {
    files: ["works.js"],
    languageOptions: { ecmaVersion: 2023, sourceType: "script", globals: BROWSER },
    rules: {
      // every top-level name here is the point of the file
      "no-unused-vars": "off",
      "no-undef": "error", eqeqeq: ["warn", "smart"], "no-var": "warn",
    },
  },
  {
    files: ["room.js", "nav.js"],
    languageOptions: { ecmaVersion: 2023, sourceType: "script",
                       globals: { ...BROWSER, ...SHARED } },
    rules: {
      "no-unused-vars": "off",
      "no-undef": "error", eqeqeq: ["warn", "smart"], "no-var": "warn",
    },
  },
  {
    files: ["tools-*.mjs"],
    languageOptions: {
      ecmaVersion: 2023, sourceType: "module",
      globals: { process: "readonly", console: "readonly", fetch: "readonly",
                 WebSocket: "readonly", URL: "readonly", Buffer: "readonly",
                 setTimeout: "readonly", clearTimeout: "readonly" },
    },
    rules: { "no-undef": "error", "no-unused-vars": ["warn", { args: "none" }] },
  },
];
