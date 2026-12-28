import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "Boa Apps Studio",
        short_name: "Boa Apps",
        description: "Small mobile apps with a character of their own.",
        start_url: "/",
        display: "standalone",
        background_color: "#ffffff",
        theme_color: "#f9b9d0",
        icons: [
            {
                src: "/android-chrome-192x192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/android-chrome-512x512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
