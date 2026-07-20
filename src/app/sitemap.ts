import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://jovianex.com";

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/ecosystem`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/solutions`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/technology`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/careers`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/partners`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/industries`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/investors`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/newsroom`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/cookies`,
      lastModified: new Date(),
    },

    {
      url: `${baseUrl}/security`,
      lastModified: new Date(),
    },
  ];
}