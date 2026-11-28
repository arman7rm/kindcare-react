import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NOT_FOUND, PAGES, pageUrl } from "../content/pages";

const setMeta = (selector: string, attr: string, value: string) =>
  document.querySelector(selector)?.setAttribute(attr, value);

/**
 * Keeps the document title, description, canonical URL and og tags in sync
 * with the current route. The build also writes these values into a static
 * <route>.html for each page (see vite.config.ts), so crawlers that don't run
 * JS see them too.
 */
const RouteMeta = () => {
  const { pathname: rawPath } = useLocation();
  // "/careers/" and "/careers" are the same page.
  const pathname = rawPath.length > 1 ? rawPath.replace(/\/+$/, "") : rawPath;

  useEffect(() => {
    const page = PAGES[pathname] ?? NOT_FOUND;
    const url = pageUrl(pathname);
    document.title = page.title;
    setMeta('meta[name="description"]', "content", page.description);
    setMeta('meta[property="og:title"]', "content", page.title);
    setMeta('meta[property="og:description"]', "content", page.description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('link[rel="canonical"]', "href", url);

    // Keep unknown URLs out of search results.
    let robots = document.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!PAGES[pathname]) {
      if (!robots) {
        robots = document.createElement("meta");
        robots.name = "robots";
        document.head.appendChild(robots);
      }
      robots.content = "noindex";
    } else {
      robots?.remove();
    }
  }, [pathname]);

  return null;
};

export default RouteMeta;
