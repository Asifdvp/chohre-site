"use client";

import { useActionState } from "react";
import RightArrow from "@/assets/icons/right-arrow.svg";
import { sendContactMessage, type ContactState } from "./actions";

const INITIAL_STATE: ContactState = { status: "idle" };
const LABEL = "block text-black/80 text-sm leading-5 font-medium mb-1";
const INPUT =
  "w-full px-4 py-2.5 rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary/50";

const ContactForm = () => {
  const [state, action, pending] = useActionState(
    sendContactMessage,
    INITIAL_STATE,
  );

  return (
    <form action={action} className="space-y-3" aria-label="Əlaqə formu">
      <h2 className="text-base font-semibold text-black/80 mb-2">
        Bizə yazın
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="contact-name" className={LABEL}>
            Ad və soyad *
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            required
            maxLength={100}
            defaultValue={state.values?.name}
            className={INPUT}
            placeholder="Ad və soyad"
            autoComplete="name"
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className={LABEL}>
            Telefon nömrəsi *
          </label>
          <input
            id="contact-phone"
            type="tel"
            name="phone"
            required
            maxLength={30}
            defaultValue={state.values?.phone}
            className={INPUT}
            placeholder="+994 XX XXX XX XX"
            autoComplete="tel"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className={LABEL}>
          Email
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          maxLength={150}
          defaultValue={state.values?.email}
          className={INPUT}
          placeholder="example@email.com"
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className={LABEL}>
          Mesajınız
        </label>
        <textarea
          id="contact-message"
          name="message"
          maxLength={2000}
          defaultValue={state.values?.message}
          className={`${INPUT} h-27`}
          placeholder="Mesajınızı yazın..."
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p
        role="status"
        className={`text-sm ${state.status === "error" ? "text-red-700" : "text-black/80"}`}
      >
        {state.message}
      </p>

      <div className="flex justify-end mt-4">
        <button
          type="submit"
          disabled={pending}
          className="text-white bg-primary-dark px-4 py-1.5 rounded-[48px] flex items-center gap-3 cursor-pointer transition-colors duration-300 ease-in-out disabled:opacity-60"
        >
          <span>{pending ? "Göndərilir..." : "Göndər"}</span>
          <span className="bg-white w-9 h-9 rounded-full flex items-center justify-center [&_svg_path]:fill-primary">
            <RightArrow aria-hidden="true" />
          </span>
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
