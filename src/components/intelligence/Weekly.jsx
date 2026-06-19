import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Info } from 'lucide-react';

export default function Weekly() {
    const { data: briefings = [], isLoading } = useQuery({
        queryKey: ['weeklyBriefings'],
        queryFn: () => base44.entities.WeeklyBriefing.list('-week_start', 12),
    });

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Weekly Intelligence Briefing
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This section summarizes the most important developments from the past week including major infrastructure developments, narratives strengthening, institutional adoption signals, market environment changes, and key ecosystem insights.
                    </p>
                </CardContent>
            </Card>

            {/* Briefings */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading briefings...</div>
            ) : briefings.length === 0 ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        No weekly briefings available yet. Check back soon.
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-6">
                    {briefings.map((briefing, idx) => (
                        <motion.div
                            key={briefing.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic">
                                <CardHeader>
                                    <CardTitle className="text-light flex items-center gap-2">
                                        <Calendar className="h-5 w-5 text-golden" />
                                        Week of {briefing.week_start}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    {briefing.infrastructure_developments && (
                                        <div>
                                            <h4 className="text-golden font-medium mb-2">Infrastructure Developments</h4>
                                            <p className="text-muted leading-relaxed">{briefing.infrastructure_developments}</p>
                                        </div>
                                    )}

                                    {briefing.narratives_strengthening && (
                                        <div>
                                            <h4 className="text-golden font-medium mb-2">Narratives Strengthening</h4>
                                            <p className="text-muted leading-relaxed">{briefing.narratives_strengthening}</p>
                                        </div>
                                    )}

                                    {briefing.institutional_signals && (
                                        <div>
                                            <h4 className="text-golden font-medium mb-2">Institutional Signals</h4>
                                            <p className="text-muted leading-relaxed">{briefing.institutional_signals}</p>
                                        </div>
                                    )}

                                    {briefing.market_environment && (
                                        <div>
                                            <h4 className="text-golden font-medium mb-2">Market Environment</h4>
                                            <p className="text-muted leading-relaxed">{briefing.market_environment}</p>
                                        </div>
                                    )}

                                    {briefing.key_insights && (
                                        <div className="bg-cosmic-navy-lighter rounded-lg p-4 border border-golden/20">
                                            <h4 className="text-golden font-medium mb-2">Key Insights</h4>
                                            <p className="text-muted leading-relaxed">{briefing.key_insights}</p>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}