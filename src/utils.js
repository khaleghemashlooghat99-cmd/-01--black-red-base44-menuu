export function createPageUrl(page, params) {
  const url = new URL(window.location.origin);
  url.pathname = page;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }
  return url.toString();
}
