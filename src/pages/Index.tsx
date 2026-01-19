import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedProperties from "@/components/FeaturedProperties";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import TrustSection from "@/components/TrustSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { OnboardingQuestions } from "@/components/OnboardingQuestions";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user, loading } = useAuth();
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [checkingOnboarding, setCheckingOnboarding] = useState(false);

  useEffect(() => {
    const checkOnboardingStatus = async () => {
      if (!user || loading) return;
      
      // If URL has onboarding=true, show it directly
      if (searchParams.get("onboarding") === "true") {
        setShowOnboarding(true);
        setSearchParams({});
        return;
      }

      // Check if user has completed onboarding by checking their profile
      setCheckingOnboarding(true);
      try {
        const { data: profile } = await supabase
          .from("profiles")
          .select("user_type, city")
          .eq("user_id", user.id)
          .maybeSingle();

        // If user has no profile or hasn't set their user_type, show onboarding
        if (!profile || !profile.user_type) {
          setShowOnboarding(true);
        }
      } catch (error) {
        console.error("Error checking onboarding status:", error);
      } finally {
        setCheckingOnboarding(false);
      }
    };

    checkOnboardingStatus();
  }, [user, loading, searchParams, setSearchParams]);

  return (
    <>
      <Helmet>
        <title>ImmoIA - Trouvez votre logement idéal en Afrique | Plateforme immobilière intelligente</title>
        <meta 
          name="description" 
          content="ImmoIA est la plateforme immobilière intelligente pour trouver votre logement en Afrique. Location, colocation, vente - notre IA vous aide à trouver le bien parfait." 
        />
        <meta name="keywords" content="immobilier, location, appartement, maison, Cameroun, Yaoundé, Douala, logement, colocation, IA" />
        <link rel="canonical" href="https://immoia.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="ImmoIA - Plateforme immobilière intelligente en Afrique" />
        <meta property="og:description" content="Trouvez votre logement idéal grâce à notre IA. Location, colocation, vente - des milliers d'annonces vérifiées." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://immoia.com" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="ImmoIA - Plateforme immobilière intelligente" />
        <meta name="twitter:description" content="Trouvez votre logement idéal grâce à notre IA." />
      </Helmet>

      {showOnboarding && user && (
        <OnboardingQuestions 
          userId={user.id} 
          onComplete={() => setShowOnboarding(false)} 
        />
      )}

      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <FeaturedProperties />
        <HowItWorks />
        <Testimonials />
        <TrustSection />
        <CTASection />
        <Footer />
      </main>
    </>
  );
};

export default Index;
