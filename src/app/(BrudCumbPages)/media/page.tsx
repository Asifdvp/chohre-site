import MediaList from "@/modules/media/containers/MediaList";
import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Xəbərlər və tibbi bloq",
  description:
    "Akne, melazma, lazer prosedurları, saç əkimi və dəri sağlamlığı haqqında Çöhrə Estetik Klinikasının xəbərləri və tibbi məqalələri.",
  path: "/media",
});

const Media = async () => {
  return (
    <div className="pb-8 md:pb-12">
      <JsonLd data={breadcrumbSchema({ name: "Xəbərlər", path: "/media" })} />
      <MediaList />
    </div>
  );
};

export default Media;
