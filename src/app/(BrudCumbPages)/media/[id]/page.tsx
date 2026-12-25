import Container from "@/components/shared/Container";
import JsonLd from "@/components/shared/JsonLd";
import DetailContent from "@/modules/mediaDetail/containers/DetailContent";
import { getNewsById, type NewsDetail as Article } from "@/lib/api";
import { toIsoDate } from "@/lib/date";
import {
  breadcrumbSchema,
  CLINIC_ID,
  LOGO_URL,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
  toPlainText,
} from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

const getMainImage = (article: Article) =>
  article.images.find((img) => img.isMain) ?? article.images[0];

const getDescription = (article: Article) =>
  toPlainText(article.description) || `${article.title} — ${SITE_NAME}`;

// Səhifə ilk sorğuda yaradılır və API məlumatı kimi 5 dəqiqə keşdə qalır
export const revalidate = 300;
export const generateStaticParams = async () => [];

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const article = await getNewsById((await params).id);
  if (!article) notFound();

  const image = getMainImage(article);
  return pageMetadata({
    title: article.title,
    description: getDescription(article),
    path: `/media/${article.id}`,
    image: image && { url: image.imageUrl, alt: article.title },
    article: {
      publishedTime: toIsoDate(article.date),
      authors: article.authorName ? [article.authorName] : undefined,
    },
  });
};

const NewsDetail = async ({ params }: Props) => {
  const article = await getNewsById((await params).id);
  if (!article) notFound();

  const path = `/media/${article.id}`;
  const clinic = {
    "@type": "Organization",
    "@id": CLINIC_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL },
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: getDescription(article),
    datePublished: toIsoDate(article.date),
    author: article.authorName
      ? { "@type": "Person", name: article.authorName }
      : clinic,
    publisher: clinic,
    image: getMainImage(article)?.imageUrl,
    inLanguage: "az",
    mainEntityOfPage: `${SITE_URL}${path}`,
  };

  return (
    <Container>
      <JsonLd data={articleSchema} />
      <JsonLd
        data={breadcrumbSchema(
          { name: "Xəbərlər", path: "/media" },
          { name: article.title, path },
        )}
      />
      <DetailContent article={article} />
    </Container>
  );
};

export default NewsDetail;
