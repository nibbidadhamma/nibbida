// Build switches read from the environment. NOINDEX=1 asks search engines not to list the site (for test builds).
// siteUrl is the start of every full address (share links). SITE_URL sets it; otherwise test builds
// (NOINDEX=1) use the GitHub test address and other builds nibbida.com.
const noindex = Boolean(process.env.NOINDEX);
module.exports = {
  noindex,
  siteUrl: (process.env.SITE_URL || (noindex ? "https://nibbidadhamma.github.io" : "https://nibbida.com")).replace(/\/+$/, ""),
};
