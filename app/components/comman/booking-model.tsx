"use client";

import type { FC } from "react";
import LeadForm from "./lead-form";

type BookingModelProps = {
  closeModal: () => void;
};

const BookingModel: FC<BookingModelProps> = ({ closeModal }) => {
  return (
    <section className="relative px-0 lg:px-24">
      <button
        type="button"
        onClick={closeModal}
        aria-label="Close modal"
        className="absolute -top-2 lg:right-22 right-0 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105"
      >
        ✕
      </button>

      <div className="w-full max-w-[440px] z-20">
        <div className="relative rounded-[20px] shadow-2xl overflow-hidden bg-white" style={{ maxHeight: "85vh" }}>
          <div className="overflow-y-auto p-10" style={{ maxHeight: "85vh" }}>
            <LeadForm
              pageName="Website Popup Form"
              title="Book An Appointment"
              onSuccess={() => setTimeout(closeModal, 1800)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingModel;
