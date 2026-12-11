import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router";

interface SEOHelmetProps {
    title: string;
    description: string;
}

const SITE_NAME = "KuroDev | Andrés Licona";
const BASE_URL = "https://andreslicona.netlify.app";
const OG_IMAGE = `${BASE_URL}/og-image.jpg`;

export default function SEOHelmet({ title, description }: SEOHelmetProps) {
    const { pathname } = useLocation();
    const fullTitle = `${title} | ${SITE_NAME}`;
    const url = `${BASE_URL}${pathname === "/" ? "/" : pathname.replace(/\/$/, "")}`;

    return (
        <Helmet>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />

            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:site_name" content={SITE_NAME} />
            <meta property="og:image" content={OG_IMAGE} />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={OG_IMAGE} />
        </Helmet>
    );
}
