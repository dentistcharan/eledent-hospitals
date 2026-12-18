"use client";

import type { FC } from "react";
import LeadForm from "./lead-form";

const BookingBlog: FC = () => {
  return (
    <section>
      <div className="w-full max-w-[440px] z-20">
        <div className="relative rounded-[10px] shadow-2xl overflow-hidden bg-white p-4">
          <LeadForm
            pageName="Blog Sidebar Form"
            title="Book An Appointment"
            variant="compact"
          />
        </div>
      </div>
    </section>
  );
};

export default BookingBlog;
