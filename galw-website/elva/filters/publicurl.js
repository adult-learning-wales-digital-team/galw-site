export function publicurl(link, lang) {
  const isProduction = process.env.NODE_ENV === 'production';

  if (isProduction && lang === 'cy') {
    return link.replace(/^\/cy\//, '/');
  }

  return link;
}
