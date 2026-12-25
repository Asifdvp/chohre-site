import ShowHTMLContent from "@/components/shared/ShowHTMLContent";
import type { IDoctorData } from "@/types";
import DoctorIamge from "../components/DoctorImage";

// Təsvir çox vaxt həkimin adı olan <h2> ilə başlayır, ad isə artıq H1-dədir
const removeNameHeading = (html: string, name: string) =>
  html.replace(/<h[12][^>]*>([^<]*)<\/h[12]>/i, (heading, text: string) =>
    text.trim() === name.trim() ? "" : heading,
  );

const DoctorDetailContent = ({ doctor }: { doctor: IDoctorData }) => {
  return (
    <div className="pb-8 md:pb-12 ">
      <div className=" flex flex-col-reverse md:flex-row gap-4 md:gap-6">
        <div className="w-full md:w-1/3 ">
          <DoctorIamge doctor={doctor} />
        </div>

        <div className="rounded-lg  px-4  border border-primary/12 w-full md:w-2/3 p-3  md:px-5 ">
          <h1 className="text-lg leading-7 md:text-2xl md:leading-8 font-bold text-black/80">
            {doctor.name}
          </h1>
          <p className="text-sm leading-5 font-medium text-primary mb-3">
            {doctor.specialty}
          </p>
          <ShowHTMLContent
            content={removeNameHeading(doctor.description, doctor.name)}
          />
        </div>
      </div>
    </div>
  );
};

export default DoctorDetailContent;
