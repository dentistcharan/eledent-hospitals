import type { Metadata } from "next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ContactHero from "../components/contact-us/contact-hero";
import ContactAbout from "../components/contact-us/contact-about";
import ContactForm from "../components/contact-us/contact-form";
import ContactFaq from "../components/contact-us/contact-faq";
import { getMetadataByPath } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return await getMetadataByPath("/contact-us");
}
export default function ContactUs() {
  return (
    <div>
      <Navbar />
      <main>
        <ContactHero />
        <ContactAbout />
        <ContactForm />
        <ContactFaq />
        <Footer />
      </main>
    </div>
  );
}