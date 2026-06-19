import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, MessageSquare, ClipboardList, Sparkles } from 'lucide-react';
import MasterCodex from '@/components/codex/MasterCodex';
import BetaFeedbackTracker from '@/components/codex/BetaFeedbackTracker';
import QualityReports from '@/components/codex/QualityReports';
import SolenePersonality from '@/components/codex/SolenePersonality';

const TABS = [
  { id: 'codex', label: 'Master Codex', icon: BookOpen, component: MasterCodex },
  { id: 'feedback', label: 'Beta Feedback', icon: MessageSquare, component: BetaFeedbackTracker },
  { id: 'quality', label: 'Quality Reports', icon: ClipboardList, component: QualityReports },
  { id: 'solene', label: 'Solène Rules', icon: Sparkles, component: SolenePersonality },
];

export default function CodexDashboard() {
  const [activeTab, setActiveTab] = useState('codex');

  const ActiveComponent = TABS.find((t) => t.id === activeTab)?.component || MasterCodex;

  return (
    <div className="min-h-screen px-6 py-8 md:py-12" style={{ background: '#070816' }}>
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="rounded-lg flex items-center justify-center"
              style={{ width: 32, height: 32, background: 'rgba(140,90,255,0.15)' }}
            >
              <BookOpen size={16} style={{ color: '#8C5AFF' }} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: 'rgba(140,90,255,0.55)' }}>
              Internal · Admin Only
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-light text-white">Master Codex</h1>
          <p className="text-sm mt-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
            Project memory, quality tracking, beta feedback, and release notes — for the Untangled team only.
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-1 mb-8 overflow-x-auto" style={{ scrollbarWidth: 'none' }}>
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl whitespace-nowrap transition-all text-sm"
                style={{
                  background: isActive ? 'rgba(140,90,255,0.15)' : 'transparent',
                  border: isActive ? '1px solid rgba(140,90,255,0.3)' : '1px solid transparent',
                  color: isActive ? 'white' : 'rgba(255,255,255,0.4)',
                  fontWeight: isActive ? 500 : 400,
                  cursor: 'pointer',
                }}
              >
                <tab.icon size={15} style={{ color: isActive ? '#8C5AFF' : 'rgba(255,255,255,0.3)' }} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <ActiveComponent />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}