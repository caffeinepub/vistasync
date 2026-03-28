import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useSubmitDemoRequest } from "@/hooks/useQueries";
import { ArrowRight, CheckCircle2, Loader2, Mail, Phone } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const { ref, isVisible } = useIntersectionObserver();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    organization: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const mutation = useSubmitDemoRequest();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutation.mutateAsync({
        name: form.name,
        email: form.email,
        phone: form.phone,
        organization: form.organization,
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    }
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 bg-vs-blue-light"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <span className="inline-block text-vs-blue font-semibold text-sm uppercase tracking-widest mb-3">
            Contact
          </span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-vs-text-primary">
            Get in Touch
          </h2>
          <p className="text-vs-text-secondary mt-3 text-base max-w-lg mx-auto">
            Whether you're a patient, hospital, or investor—we'd love to hear
            from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-5 mb-8">
              <a
                href="mailto:support@vistasync.in"
                className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-card border border-border hover:shadow-card-hover transition-shadow group"
              >
                <div className="w-10 h-10 rounded-xl bg-vs-blue/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-vs-blue" />
                </div>
                <div>
                  <p className="text-xs text-vs-text-secondary">Email us at</p>
                  <p className="font-semibold text-vs-text-primary group-hover:text-vs-blue transition-colors">
                    support@vistasync.in
                  </p>
                </div>
              </a>
              <a
                href="tel:+919481172775"
                className="flex items-center gap-4 bg-white rounded-xl p-4 shadow-card border border-border hover:shadow-card-hover transition-shadow group"
              >
                <div className="w-10 h-10 rounded-xl bg-vs-green/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-vs-green" />
                </div>
                <div>
                  <p className="text-xs text-vs-text-secondary">Call us at</p>
                  <p className="font-semibold text-vs-text-primary group-hover:text-vs-green transition-colors">
                    +91 9481172775
                  </p>
                </div>
              </a>
            </div>

            <div className="bg-vs-deep-blue rounded-xl p-6 text-white">
              <h3 className="font-heading font-bold text-lg mb-2">
                Are you a hospital?
              </h3>
              <p className="text-blue-200 text-sm mb-4">
                Join our network of 500+ hospitals and give your patients a
                seamless digital experience.
              </p>
              <Button
                className="bg-vs-green hover:bg-vs-green/90 text-white rounded-[10px] font-semibold w-full"
                onClick={() =>
                  document
                    .querySelector("#contact-form")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                data-ocid="contact.secondary_button"
              >
                Request Hospital Demo <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>

          <div
            id="contact-form"
            className={`transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8"
            }`}
          >
            <div className="bg-white rounded-2xl shadow-card border border-border p-7">
              {submitted ? (
                <div
                  className="text-center py-10"
                  data-ocid="contact.success_state"
                >
                  <CheckCircle2 className="w-14 h-14 text-vs-green mx-auto mb-4" />
                  <h3 className="font-heading font-bold text-xl text-vs-text-primary mb-2">
                    Thank you!
                  </h3>
                  <p className="text-vs-text-secondary">
                    We'll get back to you within 24 hours.
                  </p>
                  <Button
                    variant="outline"
                    className="mt-6 border-vs-blue text-vs-blue hover:bg-vs-blue/5"
                    onClick={() => setSubmitted(false)}
                  >
                    Send another message
                  </Button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  data-ocid="contact.panel"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="name"
                        className="text-sm font-medium text-vs-text-primary"
                      >
                        Full Name *
                      </Label>
                      <Input
                        id="name"
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, name: e.target.value }))
                        }
                        required
                        className="rounded-lg"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="email"
                        className="text-sm font-medium text-vs-text-primary"
                      >
                        Email *
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="rahul@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, email: e.target.value }))
                        }
                        required
                        className="rounded-lg"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="phone"
                        className="text-sm font-medium text-vs-text-primary"
                      >
                        Phone
                      </Label>
                      <Input
                        id="phone"
                        placeholder="+91 XXXXXXXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, phone: e.target.value }))
                        }
                        className="rounded-lg"
                        data-ocid="contact.input"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor="org"
                        className="text-sm font-medium text-vs-text-primary"
                      >
                        Organization
                      </Label>
                      <Input
                        id="org"
                        placeholder="AIIMS Delhi"
                        value={form.organization}
                        onChange={(e) =>
                          setForm((p) => ({
                            ...p,
                            organization: e.target.value,
                          }))
                        }
                        className="rounded-lg"
                        data-ocid="contact.input"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <Label
                      htmlFor="message"
                      className="text-sm font-medium text-vs-text-primary"
                    >
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us about your needs..."
                      rows={3}
                      value={form.message}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, message: e.target.value }))
                      }
                      className="rounded-lg resize-none"
                      data-ocid="contact.textarea"
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-vs-green hover:bg-vs-green/90 text-white rounded-[10px] font-semibold"
                    disabled={mutation.isPending}
                    data-ocid="contact.submit_button"
                  >
                    {mutation.isPending ? (
                      <>
                        <Loader2 className="mr-2 w-4 h-4 animate-spin" />{" "}
                        Sending...
                      </>
                    ) : (
                      <>
                        Request Demo <ArrowRight className="ml-2 w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
