import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aaron's Webdesigns — Bespoke Luxury Web Design" },
      {
        name: "description",
        content:
          "Aaron's Webdesigns crafts bespoke, luxury digital experiences for discerning brands. Maroon, gold, and meticulously made.",
      },
      { property: "og:title", content: "Aaron's Webdesigns" },
      {
        property: "og:description",
        content: "Bespoke luxury web design for discerning brands.",
      },
    ],
  }),
});

function Monogram() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative grid h-10 w-10 place-items-center rounded-full border border-gold shadow-gold">
        <span className="text-gold-gradient font-serif text-lg font-bold">A</span>
      </div>
      <div className="leading-tight">
        <div className="font-serif text-base text-foreground">Aaron's</div>
        <div className="font-sans-elegant text-[10px] text-muted-foreground">
          Webdesigns
        </div>
      </div>
    </div>
  );
}

function Nav() {
  const items = ["Atelier", "Services", "Portfolio", "Contact"];
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-12">
        <Monogram />
        <nav className="hidden gap-10 md:flex">
          {items.map((i) => (
            <a
              key={i}
              href={`#${i.toLowerCase()}`}
              className="font-sans-elegant text-xs text-muted-foreground transition-colors hover:text-primary"
            >
              {i}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden rounded-sm border border-gold px-5 py-2 font-sans-elegant text-[11px] text-primary transition-all hover:bg-primary hover:text-primary-foreground md:inline-block"
        >
          Enquire
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden">
      <img
        src={heroImg}
        alt=""
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
      <Nav />
      <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center px-6 text-center">
        <p className="fade-up font-sans-elegant text-xs text-primary">
          ✦ Established in Excellence ✦
        </p>
        <h1 className="fade-up mt-8 font-serif text-5xl leading-[1.05] text-foreground md:text-7xl lg:text-8xl">
          Bespoke websites,
          <br />
          <span className="shimmer italic">crafted in gold.</span>
        </h1>
        <div className="gold-divider mx-auto mt-10 w-40" />
        <p className="fade-up mx-auto mt-8 max-w-2xl text-lg text-muted-foreground md:text-xl">
          Aaron's Webdesigns is a private atelier creating quietly opulent digital
          experiences for the world's most discerning brands.
        </p>
        <div className="fade-up mt-12 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="group relative overflow-hidden rounded-sm bg-gradient-to-r from-[oklch(0.65_0.16_70)] to-[oklch(0.90_0.15_90)] px-10 py-4 font-sans-elegant text-xs text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]"
          >
            Begin a Commission
          </a>
          <a
            href="#portfolio"
            className="rounded-sm border border-gold px-10 py-4 font-sans-elegant text-xs text-primary transition-colors hover:bg-primary/10"
          >
            View the Atelier
          </a>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 font-sans-elegant text-[10px] text-muted-foreground">
        Scroll ▾
      </div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center justify-center gap-4">
      <span className="h-px w-10 bg-primary" />
      <span className="font-sans-elegant text-xs text-primary">{children}</span>
      <span className="h-px w-10 bg-primary" />
    </div>
  );
}

function Services() {
  const services = [
    {
      n: "I",
      title: "Bespoke Design",
      copy: "A signature aesthetic, drawn entirely for you. No templates. No compromise.",
    },
    {
      n: "II",
      title: "Concierge Development",
      copy: "Hand-tooled code, refined to the millisecond. Performance as luxury.",
    },
    {
      n: "III",
      title: "Brand Atelier",
      copy: "Identity, typography, and motion language composed in perfect harmony.",
    },
    {
      n: "IV",
      title: "Lifetime Stewardship",
      copy: "Quiet, ongoing care. Your digital estate, immaculately maintained.",
    },
  ];
  return (
    <section id="services" className="relative bg-luxe py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <SectionLabel>The Services</SectionLabel>
        <h2 className="mx-auto mt-6 max-w-3xl text-center font-serif text-4xl text-foreground md:text-6xl">
          A practice of <span className="text-gold-gradient italic">rare</span> craft.
        </h2>
        <div className="mt-20 grid gap-px bg-primary/20 md:grid-cols-2">
          {services.map((s) => (
            <div
              key={s.n}
              className="group relative bg-card p-10 transition-colors duration-700 hover:bg-secondary md:p-14"
            >
              <div className="font-serif text-6xl text-gold-gradient opacity-40">
                {s.n}
              </div>
              <h3 className="mt-6 font-serif text-3xl text-foreground">{s.title}</h3>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                {s.copy}
              </p>
              <div className="gold-divider mt-8 w-16 transition-all duration-700 group-hover:w-32" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Atelier() {
  return (
    <section id="atelier" className="relative overflow-hidden py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:px-12">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-sm border border-gold shadow-elegant">
            <img
              src={heroImg}
              alt="The atelier"
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden border border-gold bg-background px-8 py-6 shadow-gold md:block">
            <div className="font-serif text-4xl text-gold-gradient">12</div>
            <div className="font-sans-elegant text-[10px] text-muted-foreground">
              Years of Mastery
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center">
          <SectionLabel>The Atelier</SectionLabel>
          <h2 className="mt-6 font-serif text-4xl text-foreground md:text-5xl">
            We accept only{" "}
            <span className="italic text-gold-gradient">twelve commissions</span> a
            year.
          </h2>
          <div className="gold-divider my-8 w-24" />
          <p className="text-lg leading-relaxed text-muted-foreground">
            Aaron's Webdesigns is not a studio. It is an atelier — a small house of
            artisans who believe a website should be wearable, like couture.
            Considered. Tailored. Quietly devastating.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Every commission begins with a private consultation, served with espresso
            and silence — the two conditions of fine work.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-8">
            {[
              ["280+", "Commissions"],
              ["38", "Awards"],
              ["100%", "Discretion"],
            ].map(([n, l]) => (
              <div key={l}>
                <div className="font-serif text-3xl text-gold-gradient">{n}</div>
                <div className="mt-2 font-sans-elegant text-[10px] text-muted-foreground">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonial() {
  return (
    <section className="bg-maroon-gradient py-32">
      <div className="mx-auto max-w-4xl px-6 text-center md:px-12">
        <div className="font-serif text-7xl text-gold-gradient">"</div>
        <blockquote className="mt-4 font-serif text-3xl leading-snug text-foreground md:text-4xl">
          Aaron didn't build us a website. He built us an heirloom.
          <span className="italic text-gold-gradient"> An object of desire.</span>
        </blockquote>
        <div className="gold-divider mx-auto mt-10 w-24" />
        <div className="mt-8 font-sans-elegant text-xs text-muted-foreground">
          Madame V. Laurent — Maison Laurent, Paris
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-3xl px-6 text-center md:px-12">
        <SectionLabel>Begin</SectionLabel>
        <h2 className="mt-6 font-serif text-5xl text-foreground md:text-7xl">
          Commission a <span className="italic text-gold-gradient">masterwork</span>.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg text-muted-foreground">
          A limited number of new commissions are accepted each season. Introduce
          yourself, and we shall arrange a private consultation.
        </p>
        <form className="mx-auto mt-12 flex max-w-md flex-col gap-4">
          <input
            type="email"
            placeholder="your@private.address"
            className="rounded-sm border border-gold bg-card px-5 py-4 text-center font-serif text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            type="button"
            className="rounded-sm bg-gradient-to-r from-[oklch(0.65_0.16_70)] to-[oklch(0.90_0.15_90)] px-10 py-4 font-sans-elegant text-xs text-primary-foreground shadow-gold transition-transform hover:scale-[1.02]"
          >
            Request an Audience
          </button>
        </form>
        <p className="mt-8 font-sans-elegant text-[10px] text-muted-foreground">
          Or write to · atelier@aaronswebdesigns.com
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-background py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row md:px-12">
        <Monogram />
        <p className="font-sans-elegant text-[10px] text-muted-foreground">
          © MMXXVI · Aaron's Webdesigns · All Rights Reserved
        </p>
        <div className="flex gap-6 font-sans-elegant text-[10px] text-muted-foreground">
          <a href="#" className="hover:text-primary">Instagram</a>
          <a href="#" className="hover:text-primary">Dribbble</a>
          <a href="#" className="hover:text-primary">Behance</a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Hero />
      <Atelier />
      <Services />
      <Testimonial />
      <Contact />
      <Footer />
    </main>
  );
}
