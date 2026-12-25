import CountSection from "@/modules/home/containers/CountSection";
import DepartmentSection from "@/modules/home/containers/DepartmentSection";
import DoctorSection from "@/modules/home/containers/DoctorsSection";
import MainSection from "@/modules/home/containers/MainSection";
import NewsSection from "@/modules/home/containers/NewsSection";
import TechnicalThings from "@/modules/home/containers/TechnicalThings";
import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import { CLINIC_ID, LOGO_URL, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Çöhrə Estetik Klinikası Bakı — Dermatoloq, Botoks, Lazer, Saç Əkimi",
  description:
    "Bakıda peşəkar estetik klinika. Botoks, filler, mezoterapiya, lazer epilyasiya, akne müalicəsi, FUE saç əkimi. Pulsuz konsultasiya: 070 708 61 61",
  alternates: {
    canonical: "https://cohre.az",
  },
};

const medicalClinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": CLINIC_ID,
  name: "Çöhrə Estetik Klinikası",
  alternateName: "Cohre Estetik",
  url: "https://cohre.az",
  logo: LOGO_URL,
  image: "https://cohre.az/images/about.webp",
  description:
    "Bakıda estetik dermatologiya və kosmetologiya klinikası. Botoks, filler, mezoterapiya, lazer, akne müalicəsi, saç əkimi FUE.",
  telephone: "+994707086161",
  email: "chohreestetic@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Xocalı prospekti 65",
    addressLocality: "Bakı",
    addressRegion: "Bakı",
    addressCountry: "AZ",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.38327836982031,
    longitude: 49.87860672902113,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/chohreestetic",
    "https://www.facebook.com/share/175BwgZKWr/",
    "https://www.youtube.com/channel/UC1-IViTGbYfEWolkdmuweDg",
  ],
  medicalSpecialty: "Dermatology",
  priceRange: "$$",
  currenciesAccepted: "AZN",
  paymentAccepted: "Cash, Credit Card",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Cohre Estetik",
  url: SITE_URL,
  inLanguage: "az",
};

const Home = () => {
  return (
    <>
      <JsonLd data={medicalClinicSchema} />
      <JsonLd data={websiteSchema} />
      <MainSection />
      <CountSection />
      <DepartmentSection />
      <DoctorSection />
      <NewsSection />
      <TechnicalThings />
    </>
  );
};

export default Home;
