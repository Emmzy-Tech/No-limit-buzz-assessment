"use client";

import { Download, ExternalLink } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import ProjectHeader from "@/components/dashboard/ProjectHeader";
import Sidebar from "@/components/dashboard/Sidebar";
import ProjectTitleCard from "@/components/dashboard/ProjectTitleCard";
import StatsRow from "@/components/dashboard/StatsRow";
import ProjectInfoGrid from "@/components/dashboard/ProjectInfoGrid";
import ProgressStepper from "@/components/dashboard/ProgressStepper";
import ChallengesSection from "@/components/dashboard/ChallengesSection";
import ProjectTracker from "@/components/dashboard/ProjectTracker";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'details' | 'tracker'>('details');

  return (
    <div className="min-h-screen pb-20 bg-[#F9FAFB]">
      <Navbar />

      <main className="pt-24 px-6 max-w-[1400px] mx-auto">
        <div className="flex justify-end gap-6 mb-4">
          <button className="flex items-center text-sm font-bold text-gray-800 hover:text-gray-900 transition-colors gap-2">
            <Download className="w-5 h-5 text-[#1976D2]" />
            Download Page
          </button>
          <button className="flex items-center text-sm font-bold text-gray-800 hover:text-gray-900 transition-colors gap-2">
            <ExternalLink className="w-5 h-5 text-[#1976D2]" />
            Share
          </button>
        </div>
        <ProjectHeader />

        <div className="space-y-6 mb-8">
          <ProjectTitleCard />
          <StatsRow />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Tabs & Content */}
            <div className="space-y-6">
              {/* Tabs Header */}
              <div className="border-b border-gray-200 flex gap-8">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-3 border-b-2 cursor-pointer text-sm transition-colors ${activeTab === 'details' ? 'border-gray-900 font-bold text-gray-900' : 'border-transparent font-medium text-gray-500 hover:text-gray-700'}`}
                >
                  Project Details
                </button>
                <button
                  onClick={() => setActiveTab('tracker')}
                  className={`pb-3 border-b-2 text-sm cursor-pointer transition-colors ${activeTab === 'tracker' ? 'border-gray-900 font-bold text-gray-900' : 'border-transparent font-medium text-gray-500 hover:text-gray-700'}`}
                >
                  Project Tracker
                </button>
              </div>

              {/* Tab Content */}
              <div className="space-y-6">
                <AnimatePresence mode="wait">
                  {activeTab === 'details' ? (
                    <motion.div
                      key="details"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="space-y-3">
                        <h3 className="text-gray-800 text-sm underline">About Project Sponsor</h3>
                        <p className="text-sm text-gray-500 leading-relaxed">
                          Arnergy Solar Limited (&quot;Arnergy&quot; or &quot;the Company&quot;) is a distributed utility company that provides sustainable renewable energy solutions to customers, leveraging solar and lithium-ion storage technologies.
                        </p>
                      </div>

                      <ProjectInfoGrid />

                      {/* Stepper Container with scroll on mobile if needed */}
                      <div className="py-2 overflow-x-auto">
                        <ProgressStepper />
                      </div>

                      {/* Transaction Details Sub-nav */}
                      <div className="space-y-4">
                        <div className="border-b border-gray-200 flex items-end gap-8 pb-0 overflow-x-auto">
                          <button className="text-sm font-bold text-gray-400 whitespace-nowrap pb-3 hover:text-gray-600 transition-colors">Transaction Description</button>
                          <button className="text-sm font-bold text-gray-400 whitespace-nowrap pb-3 hover:text-gray-600 transition-colors">Use of Proceeds</button>
                          <button className="text-sm font-bold text-gray-400 whitespace-nowrap pb-3 hover:text-gray-600 transition-colors">Deal Pipeline</button>
                          <button className="text-sm font-bold text-[#00695C] bg-[#B2DFDB] px-6 py-2 rounded-t-lg whitespace-nowrap border-b-4 border-[#00695C]">Transaction Update</button>
                        </div>

                        <div>
                          <p className="text-sm font-bold text-gray-700">Credit Paper <span className="text-gray-500 font-medium">[maximum 20 pages]</span> finalised <span className="text-gray-500 font-medium">[within 2 weeks of due diligence completion]</span></p>
                        </div>
                      </div>

                      <ChallengesSection />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="tracker"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProjectTracker />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Sidebar Area */}
          <div className="space-y-6">
            <Sidebar />
          </div>
        </div>
      </main>
    </div>
  );
}
