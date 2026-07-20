export default function JsonLd() {

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",

      name: "JovianeX Technologies",

      url: "https://jovianex.com",

      logo:
        "https://jovianex.com/images/logo.webp",

      description:
        "JovianeX Technologies builds intelligent digital platforms, AI solutions, logistics engines, and enterprise technology ecosystems.",

      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+971-50-306-2031",
        contactType: "customer service",
        areaServed: "AE",
        availableLanguage: [
          "English",
          "Arabic",
        ],
      },
    },

    {
      "@context": "https://schema.org",
      "@type": "WebSite",

      name: "JovianeX Technologies",

      url: "https://jovianex.com",
    },
  ];


  return (
    <script
      id="jovianex-jsonld"
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema),
      }}
    />
  );
}