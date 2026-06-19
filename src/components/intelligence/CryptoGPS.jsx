import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Navigation, Info } from 'lucide-react';

export default function CryptoGPS() {
    const { data: gpsState, isLoading } = useQuery({
        queryKey: ['cryptoGPS'],
        queryFn: async () => {
            const results = await base44.entities.CryptoGPSState.list('-updated_date', 1);
            return results[0] || null;
        },
    });

    const stageColors = {
        infrastructure: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        deployment: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
        liquidity: 'bg-green-500/10 text-green-400 border-green-500/20'
    };

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Crypto GPS - Ecosystem Orientation
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This feature explains where the crypto ecosystem currently stands and what deserves attention right now. The ecosystem moves through stages: Infrastructure (building the foundation), Deployment (implementing systems), and Liquidity (capital flowing to projects).
                    </p>
                </CardContent>
            </Card>

            {/* GPS Content */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading GPS...</div>
            ) : !gpsState ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        GPS orientation not available yet. Check back soon.
                    </CardContent>
                </Card>
            ) : (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="p-8 space-y-6">
                        {/* Current Stage */}
                        <div className="text-center pb-6 border-b border-cosmic">
                            <div className="flex items-center justify-center gap-3 mb-3">
                                <Navigation className="h-6 w-6 text-golden" />
                                <h3 className="text-2xl font-medium text-light">Current Stage</h3>
                            </div>
                            <Badge className={`text-lg px-4 py-2 ${stageColors[gpsState.current_stage]}`}>
                                {gpsState.current_stage}
                            </Badge>
                        </div>

                        {/* Guidance Sections */}
                        <div className="space-y-6">
                            {gpsState.where_we_are && (
                                <div>
                                    <h4 className="text-lg font-medium text-golden mb-2">Where We Are</h4>
                                    <p className="text-muted leading-relaxed">{gpsState.where_we_are}</p>
                                </div>
                            )}

                            {gpsState.what_it_means && (
                                <div>
                                    <h4 className="text-lg font-medium text-golden mb-2">What That Means</h4>
                                    <p className="text-muted leading-relaxed">{gpsState.what_it_means}</p>
                                </div>
                            )}

                            {gpsState.what_matters_now && (
                                <div className="bg-cosmic-navy-lighter rounded-lg p-5 border border-golden/20">
                                    <h4 className="text-lg font-medium text-golden mb-2">What Matters Most Right Now</h4>
                                    <p className="text-muted leading-relaxed">{gpsState.what_matters_now}</p>
                                </div>
                            )}

                            {gpsState.what_to_ignore && (
                                <div>
                                    <h4 className="text-lg font-medium text-golden mb-2">What To Ignore</h4>
                                    <p className="text-muted leading-relaxed">{gpsState.what_to_ignore}</p>
                                </div>
                            )}

                            {gpsState.why_it_matters && (
                                <div>
                                    <h4 className="text-lg font-medium text-golden mb-2">Why This Matters</h4>
                                    <p className="text-muted leading-relaxed">{gpsState.why_it_matters}</p>
                                </div>
                            )}
                        </div>

                        {gpsState.updated_date && (
                            <p className="text-xs text-muted text-center pt-4 border-t border-cosmic">
                                Last updated: {new Date(gpsState.updated_date).toLocaleDateString()}
                            </p>
                        )}
                    </CardContent>
                </Card>
            )}
        </div>
    );
}