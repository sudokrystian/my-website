import { useLayoutEffect } from "react";
import { Helmet } from "react-helmet-async";

interface PageMetaProps {
  title: string;
  description: string;
}

const PageMeta = ({ title, description }: PageMetaProps) => {
  useLayoutEffect(() => {
    const defaults = document.head.querySelectorAll("[data-page-default]");
    defaults.forEach((element) => element.remove());
    return () => defaults.forEach((element) => document.head.append(element));
  }, []);

  return (
    <Helmet>
      <title>{title} — Krystian Gołuch</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={`${title} — Krystian Gołuch`} />
      <meta property="og:description" content={description} />
    </Helmet>
  );
};

export default PageMeta;
