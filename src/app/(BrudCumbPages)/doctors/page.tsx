import DoctorList from "@/modules/doctors/DoctorList";
import type { Metadata } from "next";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Dermatoloq və kosmetoloqlar Bakıda",
  description:
    "Çöhrə Estetik Klinikasının dermatoloq və kosmetoloqları: ixtisası, təcrübəsi və iş sahələri ilə tanış olun, uyğun həkimi seçin.",
  path: "/doctors",
});

const Doctors = async () => {
  return (
    <div className="pb-8 md:pb-12">
      <JsonLd data={breadcrumbSchema({ name: "Həkimlər", path: "/doctors" })} />
      <DoctorList />
    </div>
  );
};

export default Doctors;
