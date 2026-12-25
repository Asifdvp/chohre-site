import Container from "@/components/shared/Container";
import JsonLd from "@/components/shared/JsonLd";
import DoctorDetailContent from "@/modules/doctorDetail/containers/DoctorDetailContent";
import { getDoctorById } from "@/lib/api";
import {
  breadcrumbSchema,
  CLINIC_ID,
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

// Səhifə ilk sorğuda yaradılır və API məlumatı kimi 5 dəqiqə keşdə qalır
export const revalidate = 300;
export const generateStaticParams = async () => [];

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const doctor = await getDoctorById((await params).id);
  if (!doctor) notFound();

  const label = `${doctor.name} — ${doctor.specialty}`;
  return pageMetadata({
    title: label,
    description: toPlainText(
      doctor.shortDescription || `${label}. ${SITE_NAME}, Bakı.`,
    ),
    path: `/doctors/${doctor.id}`,
    image: doctor.image ? { url: doctor.image, alt: label } : undefined,
  });
};

const DoctorDetail = async ({ params }: Props) => {
  const doctor = await getDoctorById((await params).id);
  if (!doctor) notFound();

  const path = `/doctors/${doctor.id}`;
  // schema.org-da Physician müəssisə tipidir, həkimin özü Person-dur
  const doctorSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}${path}#person`,
    name: doctor.name,
    jobTitle: doctor.specialty,
    description: toPlainText(doctor.shortDescription, 300) || undefined,
    image: doctor.image || undefined,
    url: `${SITE_URL}${path}`,
    worksFor: {
      "@type": "MedicalClinic",
      "@id": CLINIC_ID,
      name: SITE_NAME,
      url: SITE_URL,
    },
  };

  return (
    <Container>
      <JsonLd data={doctorSchema} />
      <JsonLd
        data={breadcrumbSchema(
          { name: "Həkimlər", path: "/doctors" },
          { name: doctor.name, path },
        )}
      />
      <DoctorDetailContent doctor={doctor} />
    </Container>
  );
};

export default DoctorDetail;
