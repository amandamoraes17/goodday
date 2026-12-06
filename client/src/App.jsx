import { useCallback, useEffect, useState } from "react";
import { fetchCommunityPreview, registerLead } from "./services/api";
import { useReveal } from "./hooks/useReveal";
import { IntroPreloader } from "./components/ui/IntroPreloader";
import { Navbar } from "./components/sections/Navbar";
import { CinematicHero } from "./components/sections/CinematicHero";
import { ActivityMarquee } from "./components/sections/ActivityMarquee";
import { ProductShowcaseSection } from "./components/sections/ProductShowcaseSection";
import { ExploreSection } from "./components/sections/ExploreSection";
import { HowToJoinSection } from "./components/sections/HowToJoinSection";
import { Footer } from "./components/sections/Footer";
import { SignupModal } from "./components/ui/SignupModal";

export default function App() {
  const [ready, setReady] = useState(false);
  const [community, setCommunity] = useState({
    stats: {
      activeMembers: 2480,
      weeklyGroups: 64,
      monthlyEvents: 18,
      firstWeekCompletionRate: 89,
    },
    activities: [],
  });
  const [selectedActivityId, setSelectedActivityId] = useState("corrida");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalActivity, setModalActivity] = useState("Corrida");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [signupResult, setSignupResult] = useState(null);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  useReveal(community.activities.length);

  useEffect(() => {
    fetchCommunityPreview().then((data) => {
      setCommunity(data);
      if (data.activities?.length > 0) {
        setSelectedActivityId(data.activities[0].id);
      }
    });
  }, []);

  const openJoin = (activityLabel = "Corrida") => {
    setFormError("");
    setModalActivity(activityLabel);
    setModalOpen(true);
  };

  const handleJoinSubmit = async ({ name, email, activity }) => {
    setSubmitting(true);
    setFormError("");
    try {
      const result = await registerLead({ name, email, activity });
      setSignupResult(result);
      setModalOpen(false);
      setCommunity((prev) => ({
        ...prev,
        stats: {
          ...prev.stats,
          activeMembers: prev.stats.activeMembers + (result.alreadyRegistered ? 0 : 1),
        },
      }));
      requestAnimationFrame(() => {
        document.getElementById("acesso")?.scrollIntoView({ behavior: "smooth" });
      });
      return true;
    } catch (err) {
      setFormError(err.message);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const currentActivity =
    community.activities.find((a) => a.id === selectedActivityId)?.label || "Corrida";

  return (
    <div className={`lp-shell ${ready ? "is-ready" : ""}`}>
      <IntroPreloader onComplete={handlePreloaderComplete} />

      <Navbar onOpenJoin={openJoin} />

      <main>
        <CinematicHero
          revealed={ready}
          stats={community.stats}
          activities={community.activities}
          onOpenJoin={openJoin}
        />

        <ActivityMarquee activities={community.activities} />

        <ProductShowcaseSection />

        <ExploreSection
          activities={community.activities}
          selectedActivityId={selectedActivityId}
          onSelectActivity={setSelectedActivityId}
          onOpenJoin={openJoin}
        />

        <HowToJoinSection
          selectedActivity={currentActivity}
          onSubmit={handleJoinSubmit}
          loading={submitting}
          error={formError}
          signupResult={signupResult}
        />
      </main>

      <Footer />

      <SignupModal
        isOpen={modalOpen}
        defaultActivity={modalActivity}
        onClose={() => setModalOpen(false)}
        onSubmit={handleJoinSubmit}
        loading={submitting}
        error={formError}
      />
    </div>
  );
}
