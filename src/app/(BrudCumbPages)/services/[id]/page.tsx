import Container from "@/components/shared/Container";
import JsonLd from "@/components/shared/JsonLd";
import ShowHTMLContent from "@/components/shared/ShowHTMLContent";
import { getServiceById } from "@/lib/api";
import {
  breadcrumbSchema,
  CLINIC_ID,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
  toPlainText,
} from "@/lib/seo";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{ id: string }>;
};

// Səhifə ilk sorğuda yaradılır və API məlumatı kimi 5 dəqiqə keşdə qalır
export const revalidate = 300;
export const generateStaticParams = async () => [];

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const service = await getServiceById((await params).id);
  if (!service) notFound();

  return pageMetadata({
    title: `${service.name} Bakıda`,
    description:
      toPlainText(service.description) ||
      `${service.name} — ${SITE_NAME}, Bakı. Konsultasiya: 070 708 61 61`,
    path: `/services/${service.id}`,
    image: service.imageUrl
      ? { url: service.imageUrl, alt: service.imageAlt || service.name }
      : undefined,
  });
};

const ServiceDetail = async ({ params }: Props) => {
  const service = await getServiceById((await params).id);
  if (!service) notFound();

  const path = `/services/${service.id}`;
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: toPlainText(service.description, 300) || undefined,
    image: service.imageUrl || undefined,
    url: `${SITE_URL}${path}`,
    areaServed: "Bakı",
    provider: {
      "@type": "MedicalClinic",
      "@id": CLINIC_ID,
      name: SITE_NAME,
      url: SITE_URL,
      telephone: "+994707086161",
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <Container>
      <JsonLd data={serviceSchema} />
      {service.faq.length > 0 && <JsonLd data={faqSchema} />}
      <JsonLd
        data={breadcrumbSchema(
          { name: "Xidmətlər", path: "/services" },
          { name: service.name, path },
        )}
      />

      <div className="pb-8 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">

          {/* Image */}
          {service.imageUrl && (
            <div className="col-span-1 relative aspect-4/3 md:aspect-auto md:min-h-[calc(100vh-25rem)]">
              <Image
                src={service.imageUrl}
                alt={service.imageAlt || service.name}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 33vw"
                className="object-cover rounded-lg"
              />
            </div>
          )}

          {/* Content */}
          <div className={`${service.imageUrl ? "md:col-span-2" : "md:col-span-3"} rounded-lg px-4 border border-primary/12 p-3 md:px-5 text-text font-sm font-normal leading-5`}>
            <h1 className="font-bold text-lg leading-7 md:text-2xl md:leading-8 mb-3 text-black/80">
              {service.name}
            </h1>

            {service.description && (
              <div>
                <h2 className="font-semibold font-base leading-6 mb-1 text-black/80">
                  Xidmət haqqında
                </h2>
                <ShowHTMLContent content={service.description} />
              </div>
            )}

            {service.benefits.length > 0 && (
              <div className="mt-3">
                <h2 className="font-semibold font-base leading-6 mb-1 text-black/80">
                  Prosedurun əhatə etdiyi sahələr
                </h2>
                <ul>
                  {service.benefits.map((b, i) => (
                    <li key={i}>• {b}</li>
                  ))}
                </ul>
              </div>
            )}

            {service.faq.length > 0 && (
              <div className="mt-4">
                <h2 className="font-semibold font-base leading-6 mb-2 text-black/80">
                  Tez-tez verilən suallar
                </h2>
                <div className="space-y-2">
                  {service.faq.map((item, i) => (
                    <div key={i}>
                      <p className="font-medium text-black/80">{item.question}</p>
                      <p className="text-black/60">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 font-medium text-black/70">
              Konsultasiya üçün zəng edin:{" "}
              <a
                href="tel:+994707086161"
                className="text-primary-dark hover:underline whitespace-nowrap"
              >
                070 708 61 61
              </a>{" "}
              və ya{" "}
              <Link href="/contact" className="text-primary-dark hover:underline whitespace-nowrap">
                bizə yazın
              </Link>
              .
            </p>
          </div>

        </div>
      </div>
    </Container>
  );
};

export default ServiceDetail;
