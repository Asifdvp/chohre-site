import Container from "@/components/shared/Container";
import GoogleMapComponent from "./Map";
import ContactForm from "./Form";
import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Əlaqə, ünvan və iş saatları",
  description:
    "Çöhrə Estetik Klinikası: Xocalı prospekti 65, Bakı. Tel: 070 708 61 61. İş saatları: Bazar ertəsi – Şənbə, 10:00–19:00. Onlayn müraciət formu.",
  path: "/contact",
});

const Contact = () => {
  return (
    <Container>
      <JsonLd data={breadcrumbSchema({ name: "Əlaqə", path: "/contact" })} />
      <div className="pb-8 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          <div className="col-span-1 relative aspect-square md:aspect-auto md:h-full">
            <GoogleMapComponent />
          </div>
          <div className="md:col-span-2 rounded-lg px-4 border border-primary/12 p-3 md:px-5 text-text font-sm font-normal leading-5">
            <ContactForm />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Contact;
