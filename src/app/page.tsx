"use client";

import { PageLayout } from "@/components/PageLayout";
import { VideoPanel } from "@/components/VideoPanel";
import { DomainCard } from "@/components/DomainCard";
import { BookOpen, Activity, HeartPulse, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <PageLayout>
      <div className="flex flex-col items-center justify-center text-center mt-12 mb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border-white/20 mb-8 text-sm font-medium text-brand-cyan">
          <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
          System Active & Online
        </div>

        <h1 className="text-5xl md:text-7xl font-heading font-extrabold tracking-tight mb-6">
          <span className="text-white">Digi</span><span className="text-gradient">Manav</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/70 max-w-2xl mb-12">
          Real-Time Digital Humans for India
        </p>

        {/* Hero Section */}
        <div className="w-full max-w-4xl mx-auto mb-16 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-brand-cyan to-brand-blue rounded-[2rem] blur opacity-25 group-hover:opacity-40 transition duration-1000 group-hover:duration-200" />
          <VideoPanel
            iframeSrc="https://embed.liveavatar.com/v1/4b61c77a-81e9-4fd3-9abc-23460f356fb3"
            domainName="Welcome Representative"
            avatarName="Aditi"
          />
        </div>

        <Link
          href="/interaction"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white text-black font-bold text-lg hover:bg-brand-cyan hover:text-black transition-all duration-300 shadow-[0_0_30px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(0,229,255,0.5)] transform hover:-translate-y-1"
        >
          Start with DigiManav <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-6xl mx-auto mb-20">
        <DomainCard
          title="Education"
          description="AI teacher avatars capable of explaining topics, generating lectures, and speaking in multiple Indian languages."
          icon={BookOpen}
          href="/education"
          color="blue"
        />
        <DomainCard
          title="Healthcare"
          description="AI doctor avatar for general health guidance, informational explanations, and multilingual communication."
          icon={Activity}
          href="/healthcare"
          color="cyan"
        />
        <DomainCard
          title="Fitness"
          description="AI fitness coach avatar for exercise guidance, workout breakdowns, and motivational speaking."
          icon={HeartPulse}
          href="/fitness"
          color="accent"
        />
      </div>

    </PageLayout>
  );
}
