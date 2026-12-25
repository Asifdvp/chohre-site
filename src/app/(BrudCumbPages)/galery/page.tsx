import GaleryTabs from "@/modules/galery/GaleryTabs";
import { getGalleryImages, getGalleryVideos } from "@/lib/api";
import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Qalereya — klinikadan foto və videolar",
  description:
    "Çöhrə Estetik Klinikasından fotolar və prosedurlar haqqında videolar.",
  path: "/galery",
});

const Galery = async () => {
  const [images, videos] = await Promise.all([
    getGalleryImages(),
    getGalleryVideos(),
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema({ name: "Qalereya", path: "/galery" })} />
      <GaleryTabs images={images} videos={videos} />
    </>
  );
};

export default Galery;
