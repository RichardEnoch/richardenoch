// src/routes.jsx
//
// The route table, shared by the browser entry (main.jsx) and the build-time
// renderer (entry-server.jsx), so the pre-rendered HTML and the live app can
// never disagree about which page lives at which address.
import React from "react";
import { Navigate, useParams, useRouteError } from "react-router-dom";
import App from "./App.jsx";
import Home from "./pages/Home.jsx";
const About = React.lazy(() => import("./pages/About.jsx"));

const Projects = React.lazy(() => import("./pages/Projects.jsx"));
const RateDetails = React.lazy(() => import("./pages/RateDetails.jsx"));
const GraphicDesignPage = React.lazy(() => import("./pages/GraphicDesignPage"));
const WebsiteDesignPage = React.lazy(
  () => import("./pages/WebsiteDesignPage.jsx"),
);
const YDpayPage = React.lazy(() => import("./pages/YDpayPage.jsx"));
const SavedupProject = React.lazy(() => import("./pages/SavedupProject.jsx"));
const SnotesProject = React.lazy(() => import("./pages/SnotesProject.jsx"));
const QuivProject = React.lazy(() => import("./pages/QuivProject.jsx"));
const TabStudioProject = React.lazy(
  () => import("./pages/TabStudioProject.jsx"),
);
const VerdeLuxeProject = React.lazy(
  () => import("./pages/VerdeLuxeProject.jsx"),
);
const CleansteadProject = React.lazy(
  () => import("./pages/CleansteadProject.jsx"),
);
const BookRionProject = React.lazy(() => import("./pages/BookRionProject.jsx"));
const GqssProject = React.lazy(() => import("./pages/GqssProject.jsx"));
const OluwatosinProject = React.lazy(
  () => import("./pages/OluwatosinProject.jsx"),
);
const MaryKidsHubProject = React.lazy(
  () => import("./pages/MaryKidsHubProject.jsx"),
);
const ADLMStudioPage = React.lazy(() => import("./pages/ADLMStudioPage.jsx"));
const NiqsUIProject = React.lazy(() => import("./pages/NiqsUIProject.jsx"));
const YDpayBrandPage = React.lazy(() => import("./pages/YDpayBrandPage.jsx"));
const WhitespacePage = React.lazy(() => import("./pages/WhitespacePage.jsx"));
const YDpayDesignPage = React.lazy(() => import("./pages/YDpayDesignPage.jsx"));
const Contact = React.lazy(() => import("./pages/Contact.jsx"));
const Resume = React.lazy(() => import("./pages/Resume.jsx"));
/* Discipline landing pages. A recruiter arrives with one discipline in mind,
   not one project, so each gets its own route rather than a query string on
   the projects grid. */
const BrandIdentity = React.lazy(() => import("./pages/BrandIdentity.jsx"));
const ProductDesign = React.lazy(() => import("./pages/ProductDesign.jsx"));
const PresentationDesignPage = React.lazy(
  () => import("./pages/PresentationDesignPage.jsx"),
);
const BookPlan = React.lazy(() => import("./pages/BookPlan.jsx"));
const TestimonialPage = React.lazy(() => import("./pages/TestimonialPage.jsx"));
const BookFlyer = React.lazy(() => import("./pages/BookFlyer.jsx"));
const BookWebsite = React.lazy(() => import("./pages/BookWebsite.jsx"));
const OfferPage = React.lazy(() => import("./pages/OfferPage.jsx"));

/* Featured projects — one project spanning several disciplines, each
   discipline on its own route so it can be linked to directly. */
import { adlmLive } from "./config/featureFlags";

const AdlmHub = React.lazy(() => import("./pages/featured/AdlmHub.jsx"));
const AdlmBrand = React.lazy(() => import("./pages/featured/AdlmBrand.jsx"));
const AdlmDesignSystem = React.lazy(
  () => import("./pages/featured/AdlmDesignSystem.jsx"),
);
const AdlmWebsite = React.lazy(
  () => import("./pages/featured/AdlmWebsite.jsx"),
);
const AdlmProductSuite = React.lazy(
  () => import("./pages/featured/AdlmProductSuite.jsx"),
);
const AdlmQuiv = React.lazy(() => import("./pages/featured/AdlmQuiv.jsx"));
const AdlmProduct = React.lazy(
  () => import("./pages/featured/AdlmProduct.jsx"),
);

// If a page's code can't load (usually a tab left open across a deploy),
// reload once to fetch the new version; otherwise show a plain message.
// eslint-disable-next-line react-refresh/only-export-components
const RouteError = () => {
  const err = useRouteError();
  const stale = /dynamically imported module|Importing a module script failed/i.test(String(err?.message || err));
  if (stale && typeof window !== "undefined" && !sessionStorage.getItem("chunk-reload")) {
    sessionStorage.setItem("chunk-reload", "1");
    window.location.reload();
    return null;
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[#050505] px-6 text-center text-white">
      <h1 className="text-3xl font-bold">Something went wrong</h1>
      <p className="text-neutral-400">Please refresh the page.</p>
      <a href="/" className="text-lime-400 hover:underline">Go home</a>
    </div>
  );
};

// Redirect component that preserves slug params. (Lives beside the route
// table on purpose; fast refresh does not matter for a one-line redirect.)
// eslint-disable-next-line react-refresh/only-export-components
const RedirectWithSlug = ({ basePath }) => {
  const { slug } = useParams();
  return <Navigate to={slug ? `${basePath}/${slug}` : basePath} replace />;
};

export const routes = [
  {
    path: "/",
    element: <App />,
    errorElement: <RouteError />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },

      { path: "projects", element: <Projects /> },
      {
        path: "projects/niqs",
        element: <Navigate to="/ui-projects/niqs" replace />,
      },
      { path: "projects/tabstudio", element: <TabStudioProject /> },
      { path: "projects/verde-luxe", element: <VerdeLuxeProject /> },
      { path: "projects/cleanstead", element: <CleansteadProject /> },
      { path: "projects/book-rion", element: <BookRionProject /> },
      { path: "projects/mary-kids-hub", element: <MaryKidsHubProject /> },
      { path: "projects/global-qs-student-summit", element: <GqssProject /> },
      { path: "projects/oluwatosin", element: <OluwatosinProject /> },
      { path: "projects/ydpay-brand", element: <YDpayBrandPage /> },
      { path: "graphic-design", element: <GraphicDesignPage /> },
      { path: "adlm-studio-designs", element: <ADLMStudioPage /> },
      { path: "whitespace-designs", element: <WhitespacePage /> },
      { path: "ydpay-designs", element: <YDpayDesignPage /> },
      { path: "website-design", element: <WebsiteDesignPage /> },
      { path: "services", element: <RateDetails /> },
      // The old name, so existing links and bookmarks still land.
      { path: "rate-details", element: <RateDetails /> },
      { path: "book", element: <BookPlan /> },
      { path: "book-flyer", element: <BookFlyer /> },
      { path: "book-website", element: <BookWebsite /> },
      { path: "offer/:token", element: <OfferPage /> },

      // ── Featured: ADLM Studio ──────────────────────────────────────────
      // Published page by page. See config/featureFlags — brand identity and
      // the design system are finished; the hub, the website case and the six
      // product pages are not, and a route that exists for an unfinished page
      // is a route someone can find.
      ...(adlmLive("hub")
        ? [{ path: "projects/featured/adlm-studio", element: <AdlmHub /> }]
        : []),
      ...(adlmLive("brand")
        ? [
            {
              path: "projects/featured/adlm-studio/brand",
              element: <AdlmBrand />,
            },
          ]
        : []),
      ...(adlmLive("design-system")
        ? [
            {
              path: "projects/featured/adlm-studio/design-system",
              element: <AdlmDesignSystem />,
            },
          ]
        : []),
      ...(adlmLive("website")
        ? [
            {
              path: "projects/featured/adlm-studio/website",
              element: <AdlmWebsite />,
            },
          ]
        : []),
      // The suite, QUIV, and one dynamic route covering the other five
      // products. The dynamic path sits after QUIV so the static match wins.
      ...(adlmLive("product")
        ? [
            {
              path: "projects/featured/adlm-studio/product",
              element: <AdlmProductSuite />,
            },
            {
              path: "projects/featured/adlm-studio/product/quiv",
              element: <AdlmQuiv />,
            },
            {
              path: "projects/featured/adlm-studio/product/:slug",
              element: <AdlmProduct />,
            },
            // Links that pre-date the featured structure keep resolving.
            {
              path: "ui-projects/quiv",
              element: (
                <Navigate
                  to="/projects/featured/adlm-studio/product/quiv"
                  replace
                />
              ),
            },
          ]
        : [{ path: "ui-projects/quiv", element: <QuivProject /> }]),
      { path: "contact", element: <Contact /> },
      { path: "resume", element: <Resume /> },
      // "cv" is what half the world types.
      { path: "cv", element: <Navigate to="/resume" replace /> },
      { path: "brand-identity", element: <BrandIdentity /> },
      { path: "product-design", element: <ProductDesign /> },
      { path: "testimonial", element: <TestimonialPage /> },
      { path: "presentation-design", element: <PresentationDesignPage /> },
      // Every case study now has its own route above. Anything else that used
      // to be served from the database falls back to the projects index.
      { path: "projects/:slug", element: <Navigate to="/projects" replace /> },

      // ✅ UI Projects (plural) — matches your navigate(`/ui-projects/${slug}`)
      { path: "ui-projects", element: <Navigate to="/projects" replace /> },
      { path: "ui-projects/ydpay-mobile-redesign", element: <YDpayPage /> },
      { path: "ui-projects/savedup", element: <SavedupProject /> },
      { path: "ui-projects/niqs", element: <NiqsUIProject /> },
      { path: "ui-projects/snotes", element: <SnotesProject /> },
      // Quiv now lives inside the ADLM suite — its redirect is declared above.
      {
        path: "ui-projects/:slug",
        element: <Navigate to="/projects" replace />,
      },

      // keep old links working by redirecting (preserving slug)
      { path: "ui-project", element: <Navigate to="/ui-projects" replace /> },
      {
        path: "ui-project/:slug",
        element: <RedirectWithSlug basePath="/ui-projects" />,
      },

      // 404 catch-all
      {
        path: "*",
        element: (
          <div className="flex min-h-screen flex-col items-center justify-center bg-[#050505] text-white">
            <h1 className="text-4xl font-bold">404</h1>
            <p className="mt-2 text-neutral-400">Page not found</p>
            <a href="/" className="mt-4 text-lime-400 hover:underline">
              Go home
            </a>
          </div>
        ),
      },
    ],
  },
];
