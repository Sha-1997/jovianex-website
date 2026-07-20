"use client";

import React, { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { usePathname, useRouter } from "next/navigation";

import { ArrowRight, Mail, ShieldCheck } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaXTwitter,
  FaWhatsapp,
} from "react-icons/fa6";

import FooterColumn from "@/components/FooterColumn";

import { Turnstile } from "@marsidev/react-turnstile";

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [subscribed, setSubscription] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [captchaToken, setCaptchaToken] = useState("");

  const validateField = (name: string, value: string): string => {
    let error = "";

    if (name === "email") {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!value.trim()) {
        error = "Please enter a valid email address.";
      } else if (!emailRegex.test(value)) {
        error = "Please enter a valid email address.";
      }
    }

    return error;
  };
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    Object.keys(formData).forEach((key) => {
      if (key !== "companyName") {
        const error = validateField(
          key,
          formData[key as keyof typeof formData],
        );

        if (error) {
          newErrors[key] = error;
        }
      }
    });

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      setSubmitError("");

      const response = await fetch("/api/subscription", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          ...formData,
          captchaToken,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error);
      }
      setSubscription(true);
      setFormData({
        email: "",
      });
    } catch (error) {
      if (error instanceof Error) {
        setSubmitError(error.message);
      } else {
        setSubmitError("Unable to send enquiry. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const footerLinks = {
    ecosystem: [
      { name: "AI Delivery", path: "/ecosystem#food" },
      { name: "AI Recruitment", path: "/ecosystem#recruitment" },
      { name: "AI Travel", path: "/ecosystem#travel" },
      { name: "AI Logistics", path: "/ecosystem#logistics" },
      { name: "AI CRM", path: "/ecosystem#crm" },
      { name: "Enterprise AI", path: "/ecosystem#enterprise" },
    ],

    solutions: [
      { name: "AI & ML Development", path: "/solutions#ai-ml-development" },
      {
        name: "Software Engineering",
        path: "/solutions#software-engineering",
      },
      {
        name: "Cloud & DevOps",
        path: "/solutions#cloud-devops",
      },
      {
        name: "Digital Transformation",
        path: "/solutions#digital-transformation",
      },
      {
        name: "API Integrations",
        path: "/solutions#api-integrations",
      },
      {
        name: "Strategic Technology",
        path: "/solutions#strategic-technology",
      },
    ],

    company: [
      { name: "About Us", path: "/about" },
      { name: "Careers", path: "/careers" },
      { name: "Partners", path: "/partners" },
      { name: "Industries", path: "/industries" },
      { name: "Investors", path: "/investors" },
      { name: "Newsroom", path: "/newsroom" },
      { name: "Contact Support", path: "/contact" },
    ],

    legal: [
      { name: "Privacy Policy", path: "/privacy" },
      { name: "Terms of Service", path: "/terms" },
      { name: "Cookie Policy", path: "/cookies" },
      { name: "Security Policy", path: "/security" },
    ],
  };

  const socialLinks = [
    {
      name: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61591566270097",
      icon: FaFacebook,
      className: "footer-social-icon text-blue-500 hover:text-blue-400",
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/jovianex_technologies/",
      icon: FaInstagram,
      className: "footer-social-icon text-pink-500 hover:text-pink-400",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/company/jovianex-technologies-fze-llc/",
      icon: FaLinkedin,
      className: "footer-social-icon text-blue-500 hover:text-blue-400",
    },
    {
      name: "YouTube",
      url: "https://www.youtube.com/@JovianeXTechnologiesFZELLC",
      icon: FaYoutube,
      className: "footer-social-icon text-red-500 hover:text-red-400",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/971503062031",
      icon: FaWhatsapp,
      className: "footer-social-icon text-green-500 hover:text-green-400",
    },
  ];

  const handleFooterNavigation = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: string,
  ) => {
    const [pagePath, hash] = path.split("#");

    // Normal routes (/contact, /about)
    if (!hash) {
      return;
    }

    e.preventDefault();

    // Same page section
    if (pathname === pagePath) {
      const element = document.getElementById(hash);

      if (element) {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        window.history.replaceState(null, "", `${pagePath}#${hash}`);
      }
    } else {
      router.push(`${pagePath}#${hash}`);
    }
  };
  return (
    <footer className="bg-white dark:bg-navy-950 border-t border-navy-100 dark:border-navy-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          {/* Brand Info & Newsletter */}
          <div className="space-y-8">
            <Link href="/" className="flex items-center">
              <Logo className="h-9.5 w-9.5" showText={true} />
            </Link>
            <p className="text-sm text-navy-600 dark:text-navy-400 w-full xl:max-w-sm leading-relaxed">
              Empowering global enterprises and consumers through a unified,
              AI-first digital ecosystem that delivers intelligent automation,
              scalable technology solutions, and seamless digital experiences.
            </p>

            {/* Social Media Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={`${social.className} transition-colors`}
                  >
                    <Icon size={22} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links Grid */}
          <div
            className="
            mt-16 
            grid 
            grid-cols-2 
            gap-8 
            xl:col-span-2 
            xl:mt-0 
            md:grid-cols-4
            "
          >
            <FooterColumn
              title="Ecosystems"
              items={footerLinks.ecosystem}
              borderColor="border-blue-500"
              onNavigate={handleFooterNavigation}
            />

            <FooterColumn
              title="Solutions"
              items={footerLinks.solutions}
              borderColor="border-orange-500"
              onNavigate={handleFooterNavigation}
            />

            <FooterColumn
              title="Company"
              items={footerLinks.company}
              borderColor="border-blue-500"
              onNavigate={handleFooterNavigation}
            />

            <FooterColumn
              title="Legal"
              items={footerLinks.legal}
              borderColor="border-orange-500"
              onNavigate={handleFooterNavigation}
            />
          </div>
        </div>

       <div
  className="
  relative
  mt-16
  py-16
  px-8
  rounded-3xl
  overflow-hidden
  border
  border-navy-200
  dark:border-navy-800
  mb-20
  "
>
  {/* Background Card */}
  <div
    aria-hidden="true"
    className="
    absolute
    inset-0
    glass-card-standard
    rounded-3xl
    bg-white/50
    dark:bg-navy-900/40
    "
  />

  {/* Blue Glow */}
  <div
    aria-hidden="true"
    className="
    absolute
    -top-24
    -left-24
    w-64
    h-64
    rounded-full
    bg-blue-500/10
    blur-[80px]
    "
  />

  {/* Purple Glow */}
  <div
    aria-hidden="true"
    className="
    absolute
    -bottom-24
    -right-24
    w-64
    h-64
    rounded-full
    bg-purple-500/10
    blur-[80px]
    "
  />


  {/* Content */}
  <div
    className="
    relative
    z-10
    flex
    flex-col
    items-center
    text-center
    "
  >

    <h3
      className="
      text-navy-900
      dark:text-white
      text-2xl
      sm:text-3xl
      lg:text-4xl
      font-bold
      mb-4
      "
    >
      Subscribe to{" "}
      <span className="reveal-text">
        JovianeX Insights
      </span>
    </h3>


    <div className="w-full max-w-lg">

      {subscribed ? (

        <p
          className="
          text-xs
          font-semibold
          text-brand-blue
          dark:text-brand-sky
          "
        >
          Thank you for subscribing!
        </p>

      ) : (

        <form
          onSubmit={handleSubmit}
          className="w-full"
        >

          <div
            className="
            flex
            items-stretch
            rounded-2xl
            overflow-hidden
            p-1
            bg-white/70
            dark:bg-slate-800/50
            border
            border-navy-200
            dark:border-slate-700/50
            backdrop-blur-md
            transition-all
            focus-within:ring-2
            focus-within:ring-blue-500/50
            "
          >

            <div className="relative grow">

              <Mail
                className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                h-4
                w-4
                text-slate-400
                "
              />


              <input
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter corporate email"
                name="email"
                required
                className="
                w-full
                bg-transparent
                border-none
                pl-11
                pr-4
                py-4
                text-sm
                text-navy-900
                dark:text-white
                outline-none
                placeholder:text-slate-500
                focus:ring-0
                "
              />

            </div>


            <button
              type="submit"
              disabled={!captchaToken || isSubmitting}
              className="
              inline-flex
              items-center
              justify-center
              rounded-r-xl
              btn-primary-standard
              px-4
              text-sm
              font-semibold
              text-white
              transition-colors
              hover:bg-blue-700
              disabled:opacity-50
              "
            >

              {isSubmitting ? (
                "Subscribing..."
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}

            </button>

          </div>


          {submitError && (
            <p
              role="alert"
              className="
              mt-2
              text-sm
              font-semibold
              text-red-500
              "
            >
              {submitError}
            </p>
          )}


          <div className="mt-4">
            <Turnstile
              siteKey={
                process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!
              }
              onSuccess={(token) => {
                setCaptchaToken(token);
              }}
              onExpire={() => {
                setCaptchaToken("");
              }}
            />
          </div>


        </form>

      )}

    </div>

  </div>

</div>

        {/* Bottom Panel */}
        <div className="mt-16 border-t border-navy-100 dark:border-navy-900 pt-8 sm:flex sm:items-center sm:justify-between text-xs text-navy-500 dark:text-navy-400">
          <p className="flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-brand-blue dark:text-brand-sky" />
            Enterprise Guard Secured. ISO 27001 Certified.
          </p>
          <p className="mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} JovianeX Technologies. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
