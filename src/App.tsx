import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Index from "@/pages/Index";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Navigator from "@/pages/Navigator";
import Institute from "@/pages/Institute";
import Projects from "@/pages/Projects";
import Awards from "@/pages/Awards";
import Partnerships from "@/pages/Partnerships";
import Community from "@/pages/Community";
import Blog from "@/pages/Blog";
import MaritimeIntelligence from "@/pages/MaritimeIntelligence";
import VesselTracker from "@/pages/VesselTracker";
import Contact from "@/pages/Contact";
import Admin from "@/pages/Admin";
import Internship from "@/pages/Internship";
import AdminInternship from "@/pages/AdminInternship";
import { PortalAuthProvider, usePortalAuth } from "@/portal/PortalAuth";
import { PortalLogin } from "@/portal/PortalLogin";
import { PortalWelcome } from "@/portal/PortalWelcome";
import { PortalLayout } from "@/portal/PortalLayout";
import { PortalDashboard } from "@/portal/PortalDashboard";
import { PortalProgramme, PortalSessions, PortalAnnouncements, PortalResources, PortalSupport, PortalProfile } from "@/portal/PortalPages";
import { PortalLearning, PortalProjectLab, PortalTeam, PortalAssignments } from "@/portal/PortalProject";
import { PortalSkillPassport, PortalProgress, PortalPortfolio } from "@/portal/PortalSkills";
import { PortalAdmin } from "@/portal/PortalAdmin";

const PracticeAnalytics = lazy(() => import("@/pages/PracticeAnalytics"));

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { participant, loading } = usePortalAuth();
  if (loading) return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse text-slate-400">Loading...</div></div>;
  if (!participant) return <Navigate to="/portal/login" replace />;
  return <>{children}</>;
}

function PortalRoutes() {
  const { participant, isFirstLogin } = usePortalAuth();
  if (participant && isFirstLogin) return <PortalWelcome />;
  return (
    <ProtectedRoute>
      <PortalLayout />
    </ProtectedRoute>
  );
}

// Reset each destination page while preserving links to specific sections.
function RouteScrollReset() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const resetScroll = () => {
      if (hash) {
        let id = hash.slice(1);
        try {
          id = decodeURIComponent(id);
        } catch {
          // Keep malformed fragments usable as literal IDs.
        }
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: "instant", block: "start" });
          return;
        }
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };

    resetScroll();

    // Menus lock body scrolling and restore focus after their exit animation.
    // Apply the destination position after that cleanup has finished as well.
    let firstFrame = 0;
    let secondFrame = 0;
    const afterMenuCleanup = () => {
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
      firstFrame = requestAnimationFrame(() => {
        secondFrame = requestAnimationFrame(resetScroll);
      });
    };
    const observer = new MutationObserver(() => {
      if (!document.body.hasAttribute("data-scroll-locked")) {
        observer.disconnect();
        afterMenuCleanup();
      }
    });
    if (document.body.hasAttribute("data-scroll-locked")) {
      observer.observe(document.body, {
        attributes: true,
        attributeFilter: ["data-scroll-locked"],
      });
    } else {
      afterMenuCleanup();
    }

    return () => {
      observer.disconnect();
      cancelAnimationFrame(firstFrame);
      cancelAnimationFrame(secondFrame);
    };
  }, [pathname, hash]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <RouteScrollReset />
      <div className="min-h-screen flex flex-col">
        <Routes>
          {/* BlueData Hub Fellow Portal (its own login + authenticated area) */}
          <Route path="/portal/login" element={
            <PortalAuthProvider>
              <PortalLogin />
            </PortalAuthProvider>
          } />
          <Route path="/portal/admin" element={
            <PortalAuthProvider>
              <PortalAdmin />
            </PortalAuthProvider>
          } />
          <Route path="/portal" element={
            <PortalAuthProvider>
              <PortalRoutes />
            </PortalAuthProvider>
          }>
            <Route index element={<PortalDashboard />} />
            <Route path="project-lab" element={<PortalProjectLab />} />
            <Route path="team" element={<PortalTeam />} />
            <Route path="assignments" element={<PortalAssignments />} />
            <Route path="learning" element={<PortalLearning />} />
            <Route path="sessions" element={<PortalSessions />} />
            <Route path="skill-passport" element={<PortalSkillPassport />} />
            <Route path="portfolio" element={<PortalPortfolio />} />
            <Route path="programme" element={<PortalProgramme />} />
            <Route path="progress" element={<PortalProgress />} />
            <Route path="resources" element={<PortalResources />} />
            <Route path="announcements" element={<PortalAnnouncements />} />
            <Route path="support" element={<PortalSupport />} />
            <Route path="profile" element={<PortalProfile />} />
          </Route>

          {/* Main site routes (with header/footer) */}
          <Route path="/*" element={
            <>
              <Header />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/services" element={<Services />} />
                  <Route path="/navigator" element={<Navigator />} />
                  <Route path="/practice-analytics" element={<Suspense fallback={<div className="p-12 text-center" role="status">Loading Practice Analytics…</div>}><PracticeAnalytics /></Suspense>} />
                  <Route path="/institute" element={<Institute />} />
                  <Route path="/dma-bluedata-hub" element={<Internship />} />
                  <Route path="/internship" element={<Internship />} />
                  <Route path="/dma-internship/apply" element={<Internship />} />
                  <Route path="/projects" element={<Projects />} />
                  <Route path="/awards" element={<Awards />} />
                  <Route path="/partnerships" element={<Partnerships />} />
                  <Route path="/community" element={<Community />} />
                  <Route path="/maritime-intelligence" element={<MaritimeIntelligence />} />
                  <Route path="/maritime-intelligence/vessel-tracker" element={<VesselTracker />} />
                  <Route path="/blog" element={<Blog />} />
                  <Route path="/blog/from-data-to-safer-seas" element={<Blog />} />
                  <Route path="/blog/transforming-raw-operational-data-into-active-reliability" element={<Blog />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/admin" element={<Admin />} />
                  <Route path="/admin/bluedata-hub" element={<AdminInternship />} />
                  <Route path="/admin/internships" element={<AdminInternship />} />
                  <Route path="/admin/dma-internship" element={<AdminInternship />} />
                </Routes>
              </main>
              <Footer />
            </>
          } />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;