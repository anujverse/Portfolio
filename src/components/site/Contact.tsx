import { motion } from "framer-motion";
import { useState } from "react";
import { Section, SectionHeading } from "./Section";
import { ClientOnly } from "./ClientOnly";
import { LazyCanvas } from "./LazyCanvas";
import { ContactScene } from "./ContactScene";
import { Mail, Linkedin, Send, MapPin, Check, Sparkles, Loader2, Phone, Instagram } from "lucide-react";
import { useSpotlight } from "@/hooks/use-spotlight";
import { sendEmail } from "@/lib/email";
import { toast } from "sonner";


export function Contact() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const spotlight = useSpotlight();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const subject = formData.get("subject") as string;
    const message = formData.get("message") as string;

    try {
      await sendEmail({ data: { name, email, subject, message } });
      setSent(true);
      toast.success("Message sent successfully!");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSent(false), 5000);
    } catch (error) {
      console.error(error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="contact">
      <SectionHeading eyebrow="Contact" title={<>Let's <span className="text-gradient">connect</span></>} description="Open for data science collaborations, internships, and analytics projects." />

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.form
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          onSubmit={handleSubmit}
          onMouseMove={spotlight.onMouseMove}
          className="glass-strong group relative overflow-hidden rounded-3xl p-6">
          <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
            style={{ background: "radial-gradient(400px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.08), transparent 60%)" }} />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mesh opacity-40 blur-3xl" />
          <div className="relative z-10 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name" placeholder="Your name" name="name" required />
              <Field label="Email" placeholder="you@example.com" type="email" name="email" required />
            </div>
            <Field label="Subject" placeholder="Project inquiry" name="subject" required />
            <div>
              <div className="mb-1.5 text-xs uppercase tracking-widest text-muted-foreground">Message</div>
              <textarea rows={5} placeholder="Tell me about the project…" name="message" required
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-neon-purple/60 focus:bg-white/[0.05]" />
            </div>
            <button type="submit" disabled={loading}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan px-6 py-3 text-sm font-medium text-background shadow-[0_10px_40px_-10px_oklch(0.72_0.22_295/0.8)] transition-transform hover:scale-[1.02] disabled:opacity-75 disabled:pointer-events-none">
              {loading ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
              ) : sent ? (
                <><Check className="h-4 w-4" /> Message sent</>
              ) : (
                <><Send className="h-4 w-4" /> Send message</>
              )}
            </button>
          </div>
        </motion.form>

        <div className="grid gap-4">
          <LazyCanvas className="relative h-[180px] md:h-[200px] overflow-hidden rounded-3xl" fallback={<div className="h-full w-full rounded-3xl bg-mesh opacity-30 blur-2xl" />}>
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background z-10 pointer-events-none" />
            <ClientOnly>
              <ContactScene />
            </ClientOnly>
          </LazyCanvas>
          <Info icon={Mail} label="Email" value="anujyadav2624@gmail.com" href="mailto:anujyadav2624@gmail.com" />
          <Info icon={Phone} label="Phone" value="+91 8802512890" href="tel:+918802512890" />
          <Info icon={Linkedin} label="LinkedIn" value="anuj-yadav-b94359327" href="https://www.linkedin.com/in/anuj-yadav-b94359327/" />
          <Info icon={Instagram} label="Instagram" value="@anuj_y.a.d.a.v" href="https://www.instagram.com/anuj_y.a.d.a.v?igsi=ZW1vbGZudXJka3p2" />
          <div onMouseMove={spotlight.onMouseMove} className="glass group relative overflow-hidden rounded-3xl p-5">
            <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
              style={{ background: "radial-gradient(250px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.1, transparent 60%)" }} />
            <div className="relative z-10">
              <div className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-neon-cyan" />
                <div className="text-sm font-medium">Delhi, India · IST</div>
              </div>
              <div className="relative mt-4 h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-purple/20">
                <div className="absolute inset-0 bg-grid opacity-40" />
                <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full">
                  <path d="M20,120 Q80,60 140,110 T260,90 T380,110" stroke="oklch(0.82 0.16 200 / 0.5)" strokeWidth="1" fill="none" />
                  <path d="M0,150 Q100,110 200,140 T400,130" stroke="oklch(0.72 0.22 295 / 0.5)" strokeWidth="1" fill="none" />
                </svg>
                <div className="absolute left-[45%] top-[45%]">
                  <div className="relative h-3 w-3 rounded-full bg-neon-cyan shadow-[0_0_20px_oklch(0.82_0.16_200/0.9)]">
                    <div className="absolute -inset-2 animate-ping rounded-full bg-neon-cyan/40" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Field({ label, placeholder, type = "text", name, required }: { label: string; placeholder: string; type?: string; name: string; required?: boolean }) {
  return (
    <div>
      <div className="mb-1.5 text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <input type={type} placeholder={placeholder} name={name} required={required}
        className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-neon-purple/60 focus:bg-white/[0.05]" />
    </div>
  );
}

function Info({ icon: Icon, label, value, href }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string; href?: string }) {
  const spotlight = useSpotlight();
  const content = (
    <>
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100"
        style={{ background: "radial-gradient(120px at var(--x,50%) var(--y,50%), oklch(0.72 0.22 295 / 0.12), transparent 60%)" }} />
      <div className="relative z-10 flex items-center gap-4 w-full">
        <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-neon-purple/30 to-neon-cyan/30 text-neon-cyan shrink-0">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
          <div className="text-sm font-medium">{value}</div>
        </div>
      </div>
    </>
  );

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" onMouseMove={spotlight.onMouseMove} className="glass group relative flex items-center gap-4 rounded-2xl p-4 overflow-hidden hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,242,254,0.15)] transition-all block">
      {content}
    </a>
  ) : (
    <div onMouseMove={spotlight.onMouseMove} className="glass group relative flex items-center gap-4 rounded-2xl p-4 overflow-hidden">
      {content}
    </div>
  );
}
