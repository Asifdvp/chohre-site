"use client";
import Container from "@/components/shared/Container";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <Container className="py-16 text-center">
      <h1 className="text-2xl font-bold text-black/80 mb-2">
        Məlumatı yükləmək mümkün olmadı
      </h1>
      <p className="text-text mb-6">
        Bir az sonra yenidən cəhd edin və ya bizə zəng edin:{" "}
        <a href="tel:+994707086161" className="text-primary-dark hover:underline whitespace-nowrap">
          070 708 61 61
        </a>
      </p>
      <button
        type="button"
        onClick={reset}
        className="bg-primary-dark text-white rounded-[48px] px-6 py-2.5 font-medium cursor-pointer"
      >
        Yenidən cəhd et
      </button>
    </Container>
  );
}
