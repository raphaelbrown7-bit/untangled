import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Info } from 'lucide-react';

export default function Narratives() {
    const { data: narratives = [], isLoading } = useQuery({
        queryKey: ['narratives'],
        queryFn: () => base44.entities.Narrative.list(),
    });

    const strengthColors = {
        emerging: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
        building: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        strengthening: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        expanding: 'bg-green-500/10 text-green-400 border-green-500/20'
    };

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Narrative Map
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed mb-4">
                        This section shows the major trends shaping the crypto ecosystem such as tokenization of real-world assets, stablecoin expansion, institutional custody, cross-chain interoperability, oracle infrastructure growth, blockchain settlement systems, decentralized finance expansion, and AI plus blockchain.
                    </p>
                    <div className="bg-cosmic-navy-lighter rounded-lg p-4 border border-cosmic">
                        <h4 className="text-sm font-medium text-light mb-2">Narrative Strength Levels</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-gray-500/20" />
                                <span className="text-muted">Emerging</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-blue-500/20" />
                                <span className="text-muted">Building</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                                <span className="text-muted">Strengthening</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full bg-green-500/20" />
                                <span className="text-muted">Expanding</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Narratives */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading narratives...</div>
            ) : narratives.length === 0 ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        No narratives available yet. Check back soon.
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {narratives.map((narrative, idx) => (
                        <motion.div
                            key={narrative.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic hover:border-golden/30 transition-all h-full">
                                <CardContent className="p-6 space-y-4">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <TrendingUp className="h-5 w-5 text-golden" />
                                            <h3 className="text-lg font-medium text-light">{narrative.name}</h3>
                                        </div>
                                        <Badge className={strengthColors[narrative.strength]}>
                                            {narrative.strength}
                                        </Badge>
                                    </div>

                                    <div className="space-y-3">
                                        <div>
                                            <h4 className="text-sm font-medium text-golden mb-1">What This Narrative Is</h4>
                                            <p className="text-sm text-muted leading-relaxed">{narrative.what_it_is}</p>
                                        </div>

                                        {narrative.what_drives_it && (
                                            <div>
                                                <h4 className="text-sm font-medium text-golden mb-1">What Is Driving It</h4>
                                                <p className="text-sm text-muted leading-relaxed">{narrative.what_drives_it}</p>
                                            </div>
                                        )}

                                        {narrative.infrastructure && (
                                            <div>
                                                <h4 className="text-sm font-medium text-golden mb-1">Infrastructure Being Built</h4>
                                                <p className="text-sm text-muted leading-relaxed">{narrative.infrastructure}</p>
                                            </div>
                                        )}

                                        {narrative.key_players?.length > 0 && (
                                            <div>
                                                <h4 className="text-sm font-medium text-golden mb-1">Key Protocols/Institutions</h4>
                                                <div className="flex flex-wrap gap-1">
                                                    {narrative.key_players.map((player, idx) => (
                                                        <Badge key={idx} variant="outline" className="text-xs border-cosmic text-light">
                                                            {player}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {narrative.cycle_stage && (
                                            <div className="pt-2 border-t border-cosmic text-xs">
                                                <span className="text-muted">Cycle Stage:</span>{' '}
                                                <span className="text-light capitalize">{narrative.cycle_stage}</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}