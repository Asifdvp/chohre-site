"use server";

import { createContactMessage } from "@/lib/api";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  values?: { name: string; phone: string; email: string; message: string };
};

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const field = (name: string, max: number) =>
    String(formData.get(name) ?? "").trim().slice(0, max);
  const values = {
    name: field("name", 100),
    phone: field("phone", 30),
    email: field("email", 150),
    message: field("message", 2000),
  };
  const success: ContactState = {
    status: "success",
    message: "Mesajınız göndərildi. Tezliklə sizinlə əlaqə saxlayacağıq.",
  };

  // Gizli sahəni yalnız botlar doldurur
  if (field("website", 100)) return success;

  if (!values.name || values.phone.replace(/\D/g, "").length < 9) {
    return {
      status: "error",
      message: "Adınızı və düzgün telefon nömrənizi yazın.",
      values,
    };
  }

  try {
    await createContactMessage({
      fullName: values.name,
      phone: values.phone,
      email: values.email || null,
      message: values.message || null,
    });
    return success;
  } catch (error) {
    console.error("Əlaqə forması göndərilmədi:", error);
    return {
      status: "error",
      message: "Mesaj göndərilmədi. Bizə zəng edin: 070 708 61 61",
      values,
    };
  }
}
