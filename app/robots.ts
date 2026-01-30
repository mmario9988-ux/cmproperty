import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: {
            userAgent: '*',
            allow: '/',
            disallow: '/private/', // Block private routes if any
        },
        sitemap: 'https://cmproperty.vercel.app/sitemap.xml',
    };
}
