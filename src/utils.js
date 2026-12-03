// Builds a link that still works if the site is hosted under a sub-path
// (for example GitHub Pages at https://user.github.io/dmhc-website/).
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path = '/') {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}
