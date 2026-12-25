"use client";
import PhoneIcon from "@/assets/icons/phone.svg";
import MailIcon from "@/assets/icons/mail.svg";
const GoogleMapComponent = () => {
  return (
    <div className="w-full h-full rounded-md overflow-hidden relative">
      <iframe
        title="Çöhrə Estetik Klinikası xəritədə: Xocalı prospekti 65, Bakı"
        src="https://www.google.com/maps?q=40.38327836982031,49.87860672902113&z=15&output=embed"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      {/* Overlay div */}
      <div className="w-[92%] text-sm md:text-xs lg:text-sm font-medium leading-5 absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg bg-[#FEFEFE] bg-opacity-90 py-3 px-2 md:px-1 lg:px-2 shadow-md text-center text-black/60">
<div className="mb-2 flex flex-wrap justify-center gap-x-4 gap-y-1 items-center">
    <div className="flex items-center gap-2"><PhoneIcon aria-hidden="true" /> <a className="py-1" href="tel:+994707086161">070 708 61 61</a></div>
    <div  className="flex items-center gap-2"><MailIcon aria-hidden="true" /> <a className="py-1" href="mailto:chohreestetic@gmail.com">chohreestetic@gmail.com</a></div>
</div>
<div>Xocalı prospekti 65, Bakı</div>
<div>İş saatları: Bazar ertəsi – Şənbə, 10:00–19:00</div>
      </div>
    </div>
  );
};

export default GoogleMapComponent;
