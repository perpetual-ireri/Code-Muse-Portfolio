import { Mail, MessageCircle, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "./ContactForm";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="container mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Intelligent."
            description="Have a software idea, business challenge or technology project? Let's discuss how we can turn it into a reliable digital solution."
          />
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-2xl border border-border bg-card/40 p-6 md:p-8">
              <ContactForm />
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="space-y-3">
              <ContactLink icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
              <ContactLink icon={MessageCircle} label="WhatsApp" value={profile.whatsapp} href={`https://wa.me/${profile.whatsapp.replace(/[^0-9]/g, "")}`} />
              <ContactLink icon={Github} label="GitHub" value="github.com/perpetual-ireri" href={profile.github} />
              <ContactLink icon={Linkedin} label="LinkedIn" value="LinkedIn profile" href={profile.linkedin} />
              <div className="flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4">
                <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-border bg-white/[0.02] text-primary">
                  <MapPin size={14} />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-wider text-fg-muted">Location</p>
                  <p className="truncate text-sm text-fg">{profile.location}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-border bg-card/40 p-4">
              <p className="text-[10px] font-mono uppercase tracking-wider text-primary">Response time</p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                Usually within 1–2 business days. For urgent inquiries, WhatsApp is fastest.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="flex items-start gap-3 rounded-xl border border-border bg-card/40 p-4 transition-colors hover:border-primary/40 hover:bg-card/80"
    >
      <span className="grid h-9 w-9 flex-shrink-0 place-items-center rounded-lg border border-border bg-white/[0.02] text-primary">
        <Icon size={14} />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-mono uppercase tracking-wider text-fg-muted">{label}</p>
        <p className="truncate text-sm text-fg">{value}</p>
      </div>
    </a>
  );
}
