import { BiodataDocument } from "@/components/biodata/BiodataDocument";
import { siteConfig } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Biodata (Anonymous)",
    description: "Anonymous version of the biodata with personal information withheld.",
    alternates: {
        canonical: `${siteConfig.url}/biodata/anonymous`,
    },
    openGraph: {
        type: "profile",
        locale: "en_US",
        url: `${siteConfig.url}/biodata/anonymous`,
        title: "Biodata (Anonymous)",
        description: "Anonymous version of the biodata with personal information withheld.",
        siteName: siteConfig.name,
    },
    twitter: {
        card: "summary_large_image",
        title: "Biodata (Anonymous)",
        description: "Anonymous version of the biodata with personal information withheld.",
        creator: siteConfig.twitterHandle,
        site: siteConfig.twitterHandle,
    },
};

export default async function BiodataPage({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
    const { edit } = await searchParams;
    return <BiodataDocument editable={edit === "true"} anonymous={true} />;
}
