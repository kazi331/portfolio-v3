import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { siteConfig } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Biodata",
    description: "Personal, educational, professional, and family profile of Kazi Shariful Islam.",
    alternates: {
        canonical: `${siteConfig.url}/biodata`,
    },
    openGraph: {
        type: "profile",
        locale: "en_US",
        url: `${siteConfig.url}/biodata`,
        title: "Biodata | Kazi Shariful Islam",
        description: "Personal, educational, professional, and family profile of Kazi Shariful Islam.",
        siteName: siteConfig.name,
        firstName: "Kazi Shariful",
        lastName: "Islam",
        username: "kazi331",
        gender: "male",
        images: [
            {
                url: "/Sharif-passport-photo.jpg",
                width: 1499,
                height: 1933,
                alt: "Kazi Shariful Islam — Biodata",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Biodata | Kazi Shariful Islam",
        description: "Personal, educational, professional, and family profile of Kazi Shariful Islam.",
        creator: siteConfig.twitterHandle,
        site: siteConfig.twitterHandle,
        images: ["/Sharif-passport-photo.jpg"],
    },
};

export default async function BiodataPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
    const { edit } = await searchParams;
    return <BiodataDocument editable={edit === "true"} anonymous={false} />;
}
