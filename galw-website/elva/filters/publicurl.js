export function publicurl(link, lang) {
  if (lang === 'cy') {
    return link.replace(/^\/cy\//, '/');
  }
  return link;
}
