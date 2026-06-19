import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Compass, Calendar, TrendingUp, Database, Map, Radio, Navigation, Globe, Wind, Archive } from 'lucide-react';

export default function StartHere() {
    const features = [
        {
            icon: Calendar,
            title: "Daily Ecosystem Intelligence",
            description: "Daily explanations of important developments in the crypto ecosystem. Focuses on infrastructure, institutional adoption, and meaningful changes.",
            color: "text-blue-400"
        },
        {
            icon: TrendingUp,
            title: "Weekly Intelligence Briefing",
            description: "Weekly summaries of the most important developments including major infrastructure, strengthening narratives, and institutional signals.",
            color: "text-purple-400"
        },
        {
            icon: Database,
            title: "Infrastructure Tracker",
            description: "Track which institutions and companies are building the crypto financial system through bank integrations, custody infrastructure, and payment networks.",
            color: "text-green-400"
        },
        {
            icon: Map,
            title: "Narrative Map",
            description: "Understand the major trends shaping the crypto ecosystem such as tokenization, stablecoin expansion, and institutional custody.",
            color: "text-yellow-400"
        },
        {
            icon: Radio,
            title: "Signal vs Noise Compass",
            description: "Understand whether the market environment is driven by real developments (signal) or speculation (noise).",
            color: "text-red-400"
        },
        {
            icon: Navigation,
            title: "Crypto GPS",
            description: "Know where the crypto ecosystem currently stands and what deserves attention right now.",
            color: "text-cyan-400"
        },
        {
            icon: Globe,
            title: "Global Integration Map",
            description: "See where blockchain adoption is happening around the world through banking integration, tokenization, and payment infrastructure.",
            color: "text-indigo-400"
        },
        {
            icon: Wind,
            title: "Calm Room",
            description: "Stay calm during market volatility by understanding what actually changed versus what is just noise.",
            color: "text-pink-400"
        },
        {
            icon: Archive,
            title: "Knowledge Archive",
            description: "Search past developments and educational content stored in the intelligence center.",
            color: "text-orange-400"
        }
    ];

    return (
        <div className="space-y-8">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-2xl text-golden flex items-center gap-3">
                        <Compass className="h-6 w-6" />
                        Platform Orientation Guide
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-light leading-relaxed">
                        This section helps new users understand how to use Untangled. It explains what each feature does and how to read the system so users can understand crypto developments without feeling overwhelmed.
                    </p>
                    
                    <div className="bg-cosmic-navy-lighter rounded-xl p-6 border border-cosmic">
                        <h3 className="text-lg font-medium text-golden mb-4">60-Second Orientation</h3>
                        <div className="space-y-3 text-muted">
                            <p>
                                <strong className="text-light">How Untangled Works:</strong> We track real developments in the crypto ecosystem—infrastructure being built, institutions adopting blockchain, and meaningful protocol upgrades—then explain them in simple language.
                            </p>
                            <p>
                                <strong className="text-light">What Each Section Does:</strong> Daily articles explain what happened today. Weekly briefings summarize the week. Infrastructure shows who's building. Narratives show what trends matter. Signal vs Noise helps you filter hype from reality.
                            </p>
                            <p>
                                <strong className="text-light">How to Read the System:</strong> Start with Daily or Weekly sections to stay informed. Use Crypto GPS to understand the current ecosystem stage. Check Signal vs Noise when markets move sharply. Visit Calm Room during volatility.
                            </p>
                            <p>
                                <strong className="text-light">Why Understanding Matters:</strong> The crypto ecosystem is building the future of finance. Most coverage focuses on prices. We focus on what's actually being built and why it matters long-term.
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Feature Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature, idx) => {
                    const Icon = feature.icon;
                    return (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic hover:border-golden/30 transition-all h-full">
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 rounded-lg bg-cosmic-navy-lighter">
                                            <Icon className={`h-6 w-6 ${feature.color}`} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-lg font-medium text-light mb-2">{feature.title}</h3>
                                            <p className="text-sm text-muted leading-relaxed">{feature.description}</p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}