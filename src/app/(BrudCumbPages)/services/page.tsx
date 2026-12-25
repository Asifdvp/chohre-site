import Container from "@/components/shared/Container";
import DepartmentCard from "@/modules/home/components/DepartmentCard";
import { getServices } from "@/lib/api";
import type { Metadata } from "next";
import EmptyState from "@/components/shared/EmptyState";
import JsonLd from "@/components/shared/JsonLd";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Estetik və dermatoloji xidmətlər Bakıda",
  description:
    "Botoks, filler, mezoterapiya, lazer epilyasiya, akne müalicəsi, FUE saç əkimi və aparat kosmetologiyası. Bakıda konsultasiya: 070 708 61 61",
  path: "/services",
});

const Services = async () => {
  const services = await getServices();

  return (
    <div className="pb-8 md:pb-12">
      <JsonLd data={breadcrumbSchema({ name: "Xidmətlər", path: "/services" })} />
      <Container>
        {services.length === 0 && (
          <EmptyState text="Xidmətlər tezliklə əlavə olunacaq." />
        )}
        <div className="grid grid-rows-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service) => (
            <DepartmentCard
              key={service.id}
              iconUrl={service.iconUrl}
              name={service.name}
              text={service.listText}
              link={`/services/${service.id}`}
            />
          ))}
        </div>
      </Container>
    </div>
  );
};

export default Services;
