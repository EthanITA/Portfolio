import { links } from "~/utils/site/links";
import { type PageSeo, seo } from "~/utils/site/seo";

export const usePage = ({ card, description, isProfile = false, name, path, title }: PageSeo): void => {
  useSeoMeta({ title, description, ogImageAlt: card, ogType: isProfile ? "profile" : "website" });
  defineOgImage("Card", { title: card });
  useSchemaOrg([
    defineWebPage({
      inLanguage: "en",
      ...(isProfile && { "@type": "ProfilePage", mainEntity: { "@id": links.identity } }),
    }),
  ]);
  if (path === seo.home.path) return;
  useSchemaOrg([
    defineBreadcrumb({
      itemListElement: [
        { item: seo.home.path, name: seo.home.name },
        { item: path, name },
      ],
    }),
  ]);
};
