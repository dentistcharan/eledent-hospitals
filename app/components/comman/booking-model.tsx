"use client";

import type { FC } from "react";
import LeadForm from "./lead-form";

type BookingModelProps = {
  closeModal: () => void;
};

const BookingModel: FC<BookingModelProps> = ({ closeModal }) => {
  return (
    <section className="relative z-20 w-full max-w-[720px] px-3 sm:px-5">
      <button
        type="button"
        onClick={closeModal}
        aria-label="Close modal"
        className="absolute -top-3 right-2 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:scale-105 sm:-right-1 sm:h-11 sm:w-11"
      >
        ✕
      </button>

      <div className="w-full">
        <div className="relative max-h-[92dvh] overflow-hidden rounded-[20px] bg-white shadow-2xl sm:rounded-[24px]">
          <div className="max-h-[92dvh] overflow-y-auto p-5 sm:p-7 lg:p-8">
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
