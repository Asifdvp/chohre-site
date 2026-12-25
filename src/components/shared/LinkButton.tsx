import Link from "next/link";
import React from "react";
import ArrowRIght from "@/assets/icons/right-arrow.svg";

const LinkButton = ({
  text = "",
  href = "/",
  className = "",
}: {
  text: string;
  href: string;
  className?: string;
}) => {
  return (
    <Link
      href={href}
      className={`flex gap-2 text-[14px] leading-5 md:text-base text-primary-dark py-2 items-center justify-end  [&_svg_path]:fill-primary-dark md:leading-6 font-medium ${className}`}
    >
      {text} <ArrowRIght aria-hidden="true" />
    </Link>
  );
};

export default LinkButton;
