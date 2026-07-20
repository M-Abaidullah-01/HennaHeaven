import Image from "next/image";
import { CalendarCheck, MapPin, MessageCircle, Sparkles } from "lucide-react";
import { Header } from "@/components/header";
import { BotanicalDivider } from "@/components/ornaments";
import { PortfolioGallery } from "@/components/sections/portfolio-gallery";
import { BrandMark } from "@/components/ui/brand-mark";
import { ImageReveal, SoftFloat } from "@/components/ui/motion-elements";
import { PageLoader } from "@/components/ui/page-loader";
import { Reveal } from "@/components/ui/reveal";
import { SocialLinks } from "@/components/ui/social-links";
import { WhatsAppLink } from "@/components/ui/whatsapp-link";
import { services } from "@/data/services";
import { siteConfig } from "@/lib/site-config";
import { cx } from "@/lib/utils";

export default function Home() {
  return (
    <>
      <PageLoader />
      <Header />
      <main>
        <HeroSection />
        <TrustSection />
        <BotanicalDivider />
        <ServicesSection />
        <PortfolioSection />
        <AboutSection />
        <BookingJourney />
        <SocialSection />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

function HeroSection() {
  return (
    <section id="home" className="relative -mt-[70px] overflow-hidden pb-20 pt-24 sm:pt-28 lg:min-h-[840px] lg:pb-24 lg:pt-32">
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(145deg,rgba(247,237,220,0.98),rgba(255,250,240,0.8)_42%,rgba(29,75,61,0.18))]" />
      <div className="absolute left-0 top-24 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-[rgba(184,151,98,0.18)]" aria-hidden="true" />
      <div className="absolute right-[-8rem] top-20 -z-10 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(216,195,153,0.22),transparent_64%)]" aria-hidden="true" />
      <div className="container-shell grid items-center gap-10 sm:gap-12 lg:grid-cols-[0.92fr_1.08fr]">
        <Reveal className="relative z-10 pt-2 lg:pt-8">
          <p className="eyebrow">Professional Henna Artist</p>
          <h1 className="font-display mt-5 max-w-4xl text-[clamp(3.25rem,10.5vw,9.2rem)] font-semibold leading-[0.84] tracking-normal text-[color:var(--primary)]">
            Henna Heaven 47
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[color:var(--muted)] sm:text-xl">
            Henna Heaven By IFRA creates detailed, personalized henna for bridal
            moments, events, Arabic-inspired looks and custom designs across
            Pakistan and the UAE.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppLink label="Book Your Henna" />
            <a href="#portfolio" className="premium-button button-secondary">
              Explore the Portfolio
            </a>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-3 border-y border-[color:var(--border)] bg-[rgba(255,250,240,0.34)] py-5 text-sm text-[color:var(--muted)]">
            <span><strong className="block font-display text-3xl text-[color:var(--primary)]">6</strong>years of artistry</span>
            <span><strong className="block font-display text-3xl text-[color:var(--primary)]">PK</strong>Pakistan</span>
            <span><strong className="block font-display text-3xl text-[color:var(--primary)]">UAE</strong>available</span>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="relative order-first min-h-[350px] sm:min-h-[460px] lg:order-none lg:min-h-[650px]">
          <ImageReveal float delay={0.18} className="absolute left-[5%] top-6 h-[78%] w-[60%] overflow-hidden arch-frame border border-white/80 bg-[color:var(--ivory)] shadow-[var(--shadow)]">
            <Image
              src="/henna3.jpg"
              alt="Detailed henna artwork used as the hero image."
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 80vw"
              className="object-cover"
            />
          </ImageReveal>
          <ImageReveal delay={0.3} className="absolute bottom-0 right-0 h-[58%] w-[47%] overflow-hidden rounded-t-full rounded-b-[28px] border-[10px] border-[color:var(--cream)] bg-[color:var(--ivory)] shadow-[0_22px_55px_rgba(18,53,44,0.22)]">
            <Image
              src="/henna13.jpg"
              alt="Square henna portfolio artwork layered in the hero."
              fill
              priority
              sizes="(min-width: 1024px) 27vw, 52vw"
              className="object-cover"
            />
          </ImageReveal>
          <SoftFloat delay={0.4} className="pattern-panel absolute right-[9%] top-[8%] hidden size-28 place-items-center rounded-full border border-[color:var(--accent)] bg-[rgba(255,250,240,0.76)] text-center text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--primary)] backdrop-blur sm:grid">
            By IFRA
          </SoftFloat>
          <SoftFloat delay={0.8} className="absolute bottom-10 left-0 hidden max-w-[260px] rounded-[18px] border border-white/70 bg-[rgba(255,250,240,0.78)] p-5 text-sm leading-6 text-[color:var(--muted)] shadow-[0_18px_50px_rgba(18,53,44,0.14)] backdrop-blur-md sm:block">
            <Sparkles className="mb-3 text-[color:var(--accent)]" size={20} />
            A calm, detail-led booking experience built around your date, design
            direction and occasion.
          </SoftFloat>
        </Reveal>
      </div>
    </section>
  );
}

function TrustSection() {
  const items = [
    "6 years of focused henna artistry",
    "Professional and personalized service",
    "Available for Pakistan and UAE bookings",
    "Designs shaped with care and detail",
  ];

  return (
    <section className="section-pad section-cream">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
        <Reveal>
          <p className="eyebrow">Brand Introduction</p>
          <h2 className="font-display ornament mt-4 max-w-md text-5xl font-semibold leading-[0.95] text-[color:var(--primary)] sm:text-6xl">
            Detailed henna for meaningful occasions.
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="grid gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <div key={item} className="group border-t border-[color:var(--border)] pt-5 transition hover:border-[color:var(--accent)]">
              <p className="text-lg font-semibold text-[color:var(--primary)]">{item}</p>
            </div>
          ))}
          <p className="sm:col-span-2 text-lg leading-8 text-[color:var(--muted)]">
            The brand direction is polished and intimate: design conversations stay
            personal, the artwork stays considered, and the path to booking is kept simple.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section id="services" className="section-pad section-ivory overflow-hidden">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Services</p>
          <h2 className="font-display mt-4 text-5xl font-semibold leading-none text-[color:var(--primary)] sm:text-6xl">
            Occasion-led henna, composed with intention.
          </h2>
        </Reveal>
        <div className="mt-16 grid gap-10">
          {services.map((service, index) => (
            <Reveal key={service.title} delay={index * 0.04}>
              <article className="group grid items-center gap-7 border-t border-[color:var(--border)] pt-8 lg:grid-cols-[0.72fr_0.95fr_0.35fr]">
                <div className={cx(
                  "relative aspect-[4/5] overflow-hidden bg-[color:var(--ivory)] shadow-[0_16px_40px_rgba(18,53,44,0.12)] lg:aspect-[5/4]",
                  index % 2 === 0 ? "rounded-t-full rounded-b-[24px]" : "rounded-t-[24px] rounded-b-full lg:order-2",
                )}>
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(min-width: 1024px) 28vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-[1.035]"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(18,53,44,0.16))] opacity-0 transition duration-500 group-hover:opacity-100" />
                </div>
                <div className={index % 2 === 0 ? "" : "lg:order-1"}>
                  <span className="inline-flex items-center gap-4 font-display text-4xl text-[color:var(--accent)]">
                    {service.number}
                    <span className="h-px w-16 bg-[color:var(--accent)]/55 transition-all duration-500 group-hover:w-24" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-3 text-4xl font-semibold text-[color:var(--primary)] sm:text-5xl">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-2xl text-lg leading-8 text-[color:var(--muted)]">
                    {service.description}
                  </p>
                </div>
                <WhatsAppLink label="Check Availability" variant="secondary" className={cx("justify-self-start", index % 2 === 0 ? "lg:justify-self-end" : "lg:order-3 lg:justify-self-end")} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PortfolioSection() {
  return (
    <section id="portfolio" className="section-pad">
      <div className="container-shell">
        <Reveal className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2 className="font-display mt-4 text-5xl font-semibold leading-none text-[color:var(--primary)] sm:text-7xl">
              Sixteen moments of pattern, patience and detail.
            </h2>
          </div>
          <p className="text-lg leading-8 text-[color:var(--muted)]">
            Explore the saved Henna Heaven 47 image collection in a balanced editorial
            layout. Tap any design for a closer, distraction-free view.
          </p>
        </Reveal>
        <PortfolioGallery />
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="section-pad overflow-hidden bg-[color:var(--primary)] text-[color:var(--cream)]">
      <div className="container-shell grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <Reveal className="relative min-h-[520px]">
          <div className="absolute inset-x-10 top-0 h-[88%] overflow-hidden arch-frame border border-white/15">
            <Image
              src="/henna10.jpg"
              alt="Henna portfolio artwork used for the about section."
              fill
              sizes="(min-width: 1024px) 38vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute bottom-0 left-0 w-56 rounded-[18px] border border-white/15 bg-white/10 p-5 backdrop-blur">
            <p className="font-display text-5xl font-semibold">6</p>
            <p className="mt-2 text-sm leading-6 text-white/72">years of professional henna experience</p>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow text-[color:var(--accent-soft)]">About the Artist</p>
          <h2 className="font-display mt-4 max-w-2xl text-5xl font-semibold leading-none sm:text-7xl">
            A personal approach to professional henna artistry.
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-8 text-white/76">
            <p>
              Henna Heaven By IFRA is shaped by careful pattern work, a love for
              expressive detail and a booking experience that keeps your occasion at
              the center of the conversation.
            </p>
            <p>
              Every inquiry begins with understanding the event, the preferred design
              direction and the region of service, whether the booking is in Pakistan
              or the UAE.
            </p>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink label="Plan Your Henna Look" className="bg-[color:var(--cream)] text-[color:var(--primary)]" />
            <SocialLinks />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function BookingJourney() {
  const steps = [
    { icon: MessageCircle, title: "Share event details", text: "Send your date, region and occasion through WhatsApp." },
    { icon: Sparkles, title: "Discuss the design", text: "Share references or describe the style you have in mind." },
    { icon: CalendarCheck, title: "Confirm availability", text: "Check timing and service fit before reserving your booking." },
    { icon: MapPin, title: "Reserve your date", text: "Finalize the booking direction for Pakistan or the UAE." },
  ];

  return (
    <section id="booking" className="section-pad">
      <div className="container-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Booking Journey</p>
          <h2 className="font-display mt-4 text-5xl font-semibold leading-none text-[color:var(--primary)] sm:text-6xl">
            A clear path from inquiry to your henna look.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-5 md:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.05}>
              <div className="h-full border-l border-[color:var(--border)] px-5 py-3">
                <step.icon size={24} className="text-[color:var(--accent)]" />
                <p className="font-display mt-5 text-3xl font-semibold text-[color:var(--primary)]">{step.title}</p>
                <p className="mt-3 leading-7 text-[color:var(--muted)]">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-12 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <WhatsAppLink region="pakistan" label="Book in Pakistan" />
          <WhatsAppLink region="uae" label="Book in UAE" variant="secondary" />
        </Reveal>
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="section-pad pattern-panel bg-[rgba(216,195,153,0.2)]">
      <div className="container-shell relative z-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <p className="eyebrow">Social Presence</p>
          <h2 className="font-display mt-4 max-w-3xl text-5xl font-semibold leading-none text-[color:var(--primary)] sm:text-7xl">
            Follow the latest pattern work and portfolio updates.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[color:var(--muted)]">
            See portfolio moments, short-form design details and new henna work across the official Henna Heaven 47 channels.
          </p>
          <SocialLinks showLabels className="mt-8" />
        </Reveal>
        <Reveal delay={0.08} className="grid w-full max-w-[500px] grid-cols-3 gap-3 lg:justify-self-end">
          {["/henna4.jpg", "/henna14.jpg", "/henna15.jpg"].map((src, index) => (
            <div
              key={src}
              className={cx(
                "relative overflow-hidden rounded-t-full rounded-b-[18px] border border-white/65 bg-[color:var(--ivory)] shadow-[0_18px_45px_rgba(18,53,44,0.11)]",
                index === 1 ? "mt-10 aspect-[3/4]" : "aspect-[3/4]",
              )}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(min-width: 1024px) 14vw, 30vw"
                className="object-cover"
              />
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="section-pad section-cream">
      <div className="container-shell relative overflow-hidden rounded-[24px] bg-[color:var(--primary)] px-6 py-14 text-[color:var(--cream)] sm:px-10 lg:px-16">
        <div className="absolute inset-y-0 right-0 hidden w-[48%] lg:block">
          <Image src="/henna16.jpg" alt="" fill sizes="50vw" className="object-cover opacity-55 mix-blend-screen" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--primary)_0%,rgba(18,53,44,0.68)_36%,rgba(18,53,44,0.18)_100%)]" />
        </div>
        <div className="absolute inset-0 opacity-[0.08] pattern-panel" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl">
          <p className="eyebrow text-[color:var(--accent-soft)]">Reserve Your Date</p>
          <h2 className="font-display mt-4 text-5xl font-semibold leading-none sm:text-7xl">
            Let your henna feel as considered as the occasion itself.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/76">
            Booking inquiries are available through WhatsApp for Pakistan and the UAE.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppLink label="Book on WhatsApp" className="bg-[color:var(--cream)] text-[color:var(--primary)]" />
            <a href="#portfolio" className="premium-button border border-white/20 text-[color:var(--cream)]">
              View Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--border)] bg-[color:var(--cream)] py-14">
      <BotanicalDivider />
      <div className="container-shell mt-12 grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="pt-1">
          <BrandMark variant="light" />
          <p className="mt-6 max-w-sm leading-7 text-[color:var(--muted)]">
            {siteConfig.businessType}. Available in Pakistan and UAE.
          </p>
        </div>
        <nav className="grid gap-3 text-sm font-bold text-[color:var(--primary)]" aria-label="Footer navigation">
          <span className="eyebrow mb-2 text-[color:var(--muted)]">Explore</span>
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center hover:text-[color:var(--accent)]">
              {item.label}
            </a>
          ))}
        </nav>
        <div>
          <span className="eyebrow mb-4 block text-[color:var(--muted)]">Connect</span>
          <SocialLinks showLabels />
          <div className="mt-6 flex flex-col gap-2 text-sm">
            <WhatsAppLink region="pakistan" label="WhatsApp Pakistan" variant="minimal" />
            <WhatsAppLink region="uae" label="WhatsApp UAE" variant="minimal" />
          </div>
        </div>
      </div>
      <div className="container-shell mt-10 border-t border-[color:var(--border)] pt-6 text-sm text-[color:var(--muted)]">
        © {year} Henna Heaven 47. All rights reserved.
      </div>
    </footer>
  );
}
