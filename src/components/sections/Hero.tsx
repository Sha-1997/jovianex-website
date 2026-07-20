import Link from "next/link";
import {
  ArrowRight,
  Brain,
  LucideIcon,
  Package2,
  ShieldCheck,
} from "lucide-react";

interface CardItem {
  title: string;
  description: string;
  icon: LucideIcon;
  iconBg: string;
  iconColor: string;
  borderColor: string;
  featured?: boolean;
}

const cards: CardItem[] = [
  {
    title: "Logistics AI",
    description:
      "AI-powered logistics solutions delivering intelligent route optimization, real-time tracking, and automated supply chain management for faster, more efficient global operations.",
    icon: Package2,
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-blue-500",
    borderColor: "border-blue-500/30",
    featured: true,
  },

  {
    title: "Recruitment",
    description:
      "Empowering businesses with intelligent talent acquisition solutions that use artificial intelligence to identify, match, and connect exceptional professionals with the right career opportunities.",
    icon: Brain,
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-blue-500",
    borderColor: "border-blue-500/30",
  },

  {
    title: "Automation",
    description:
      "Secure AI-powered automation solutions that enable autonomous workflows, streamline business processes, and help enterprises scale efficiently with intelligent technology.",
    icon: ShieldCheck,
    iconBg: "bg-blue-500/10 dark:bg-brand-sky-500/10",
    iconColor: "text-orange-500",
    borderColor: "border-blue-500/30",
  },
];

export default function Hero() {
  return (
    <section
      className="
      relative
      px-6
      py-20
      lg:py-32
      lg:px-8
      max-w-7xl
      mx-auto
      "
    >
      {/* Hero Content */}

      <div
        className="
        text-center
        max-w-4xl
        mx-auto
        animate-hero
        "
      >
        <div
          className="
          inline-flex
          items-center
          gap-x-2
          rounded-full
          px-3.5
          py-1
          text-xs
          font-semibold
          leading-6
          text-brand-blue
          dark:text-brand-sky
          bg-brand-blue/5
          border
          border-brand-blue/10
          mb-8
          dark:bg-brand-sky/5
          dark:border-brand-sky/10
          "
        >
          Sovereign AI • Engineered in the UAE
        </div>

        <h1
          className="
          text-4xl
          sm:text-6xl
          lg:text-7xl
          font-sans
          font-bold
          tracking-tight
          text-navy-900
          dark:text-white
          mb-8
          "
        >
          Pioneering Next-Generation{" "}
          <span className="reveal-text">AI Ecosystems</span>
        </h1>

        <p
          className="
          text-base
          sm:text-lg
          lg:text-xl
        text-navy-600
        dark:text-navy-400
          leading-relaxed
          max-w-3xl
          mx-auto
          mb-12
          "
        >
          Based in the UAE, JovianeX Technologies is an emerging software and
          artificial intelligence company developing intelligent digital
          platforms for consumer logistics, smart recruitment, and secure
          enterprise automation.
        </p>

        <div
          className="
          flex
          flex-col
          sm:flex-row
          items-center
          justify-center
          gap-4
          "
        >
          <Link
            href="/#contact"
            className="
            btn-primary-standard
            btn-lg
            w-full
            sm:w-auto
            "
          >
            Business Enquiry
          </Link>
        </div>
      </div>

      {/* Feature Cards */}

      <div
        className="
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        lg:gap-8
        mt-20
        items-stretch
        "
      >
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className={`
              h-full
              flex
              flex-col
              rounded-3xl
              border
              ${card.borderColor}
              bg-white/80
              dark:bg-slate-900/50
              backdrop-blur-xl
              px-8
              py-6
              transition-all
              duration-300
              hover:-translate-y-2
              hover:shadow-2xl

              ${card.featured ? "lg:scale-105 shadow-xl z-10" : ""}

              `}
            >
              <div
                className={`
                w-10
                h-10
                rounded-xl
                ${card.iconBg}
                flex
                items-center
                justify-center
                mb-4
                shrink-0
                `}
              >
                <Icon
                  className={`
                  w-5
                  h-5
                  ${card.iconColor}
                  `}
                />
              </div>

              <h3
                className="
                text-lg
                font-bold
                text-navy-900
                dark:text-white
                mb-2
                "
              >
                {card.title}
              </h3>

              <p
                className="
                text-sm
                text-navy-600
                dark:text-navy-400
                leading-snug
                "
              >
                {card.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
