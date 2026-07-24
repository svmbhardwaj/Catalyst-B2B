"use client";

import { useState, useCallback } from "react";
import Container from "@/components/ui/Container";
import SectionTitle from "@/components/ui/SectionTitle";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";
import Toast from "@/components/ui/Toast";
import { FiSend, FiLoader, FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { ContactSchema, type ContactFormData } from "@/validators/contact";

const contactChannels = [
  { icon: FiMail, title: "Email Us", value: "hello@catalystb2b.com", href: "mailto:hello@catalystb2b.com" },
  { icon: FiPhone, title: "Call Us", value: "+1 (555) 123-4567", href: "tel:+15551234567" },
  { icon: FiMapPin, title: "Visit Us", value: "San Francisco, CA 94105", href: "#" },
  { icon: FiClock, title: "Hours", value: "Mon-Fri, 9 AM - 6 PM PST" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "", email: "", company: "", phone: "", message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState<"success" | "error">("success");

  const handleChange = useCallback((field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();

    const result = ContactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const mapped: Partial<Record<keyof ContactFormData, string>> = {};
      for (const [key, msgs] of Object.entries(fieldErrors)) {
        if (msgs && msgs.length > 0) mapped[key as keyof ContactFormData] = msgs[0];
      }
      setErrors(mapped);
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      const body = await res.json();

      if (res.ok) {
        setToastMessage("Message sent successfully! Our team will respond within 24 hours.");
        setToastType("success");
        setFormData({ name: "", email: "", company: "", phone: "", message: "" });
      } else {
        setToastMessage(body.message ?? "Something went wrong. Please try again.");
        setToastType("error");
      }
    } catch {
      setToastMessage("Network error. Please check your connection.");
      setToastType("error");
    } finally {
      setIsSubmitting(false);
      setShowToast(true);
    }
  }, [formData]);

  return (
    <>
      <Container className="pt-24 md:pt-28">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      </Container>

      <section className="py-16 md:py-20">
        <Container>
          <div className="grid gap-16 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <SectionTitle
                title="Get in Touch"
                subtitle="Have a question about our platform, pricing, or implementation? Fill out the form and our team will get back to you within 24 hours."
                align="left"
              />

              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Name" id="contact-name" type="text" placeholder="Jane Smith" value={formData.name} onChange={(e) => handleChange("name", e.target.value)} error={errors.name} disabled={isSubmitting} autoComplete="name" />
                  <FormField label="Email" id="contact-email" type="email" placeholder="jane@company.com" value={formData.email} onChange={(e) => handleChange("email", e.target.value)} error={errors.email} disabled={isSubmitting} autoComplete="email" />
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Company" id="contact-company" type="text" placeholder="Acme Corp" value={formData.company} onChange={(e) => handleChange("company", e.target.value)} error={errors.company} disabled={isSubmitting} autoComplete="organization" />
                  <FormField label="Phone (optional)" id="contact-phone" type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={(e) => handleChange("phone", e.target.value)} disabled={isSubmitting} autoComplete="tel" />
                </div>
                <div>
                  <FormField as="textarea" label="Message" id="contact-message" placeholder="Tell us about your project, requirements, or any questions..." value={formData.message} onChange={(e) => handleChange("message", e.target.value)} error={errors.message} disabled={isSubmitting} rows={5} />
                </div>
                <Button type="submit" disabled={isSubmitting} size="lg" className="gap-2">
                  {isSubmitting ? <><FiLoader className="h-4 w-4 animate-spin" /> Sending...</> : <><FiSend className="h-4 w-4" /> Send Message</>}
                </Button>
              </form>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <div className="sticky top-28 space-y-6">
                {contactChannels.map((channel) => (
                  <a
                    key={channel.title}
                    href={channel.href}
                    className="flex items-start gap-4 rounded-2xl border border-editorial-clay/40 bg-editorial-warm p-6 transition-all duration-200 hover:shadow-[0_4px_16px_rgba(45,42,36,0.05)]"
                  >
                    <channel.icon className="mt-0.5 h-5 w-5 text-editorial-muted-blue" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-editorial-charcoal">{channel.title}</p>
                      <p className="mt-0.5 text-sm text-editorial-stone">{channel.value}</p>
                    </div>
                  </a>
                ))}

                <div className="mt-8 rounded-2xl border border-editorial-clay/40 bg-editorial-ivory p-6">
                  <h3 className="font-serif text-lg font-medium text-editorial-charcoal">Enterprise Support</h3>
                  <p className="mt-2 text-sm text-editorial-stone">
                    Existing customers with Enterprise plans get 24/7 priority support. Log into your account to open a ticket or start a live chat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-8 right-8 z-50 max-w-sm">
          <Toast message={toastMessage} type={toastType} onClose={() => setShowToast(false)} />
        </div>
      )}
    </>
  );
}
