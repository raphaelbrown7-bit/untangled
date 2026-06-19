import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Radio, Info, TrendingUp, TrendingDown } from 'lucide-react';

export default function SignalNoise() {
    const { data: state, isLoading } = useQuery({
        queryKey: ['signalNoiseState'],
        queryFn: async () => {
            const results = await base44.entities.SignalNoiseState.list('-updated_date', 1);
            return results[0] || null;
        },
    });

    const stateConfig = {
        noise_dominant: { position: 10, label: 'Noise Dominant', color: 'text-red-400' },
        noise_greater: { position: 30, label: 'Noise > Signal', color: 'text-orange-400' },
        balanced: { position: 50, label: 'Balanced', color: 'text-yellow-400' },
        signal_greater: { position: 70, label: 'Signal > Noise', color: 'text-blue-400' },
        signal_dominant: { position: 90, label: 'Signal Dominant', color: 'text-green-400' }
    };

    const currentConfig = state ? stateConfig[state.current_state] : stateConfig.balanced;

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Signal vs Noise Compass
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This tool helps you understand whether the market environment is driven by real developments (signal) or speculation (noise). Signal indicators include infrastructure development, institutional adoption, protocol upgrades, regulatory clarity, and tokenization projects. Noise indicators include meme coin speculation, social media hype cycles, influencer narratives, and short-term trading mania.
                    </p>
                </CardContent>
            </Card>

            {/* Compass Visual */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading compass...</div>
            ) : (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="p-8">
                        <div className="space-y-8">
                            {/* Current State */}
                            <div className="text-center">
                                <h3 className="text-2xl font-medium text-light mb-2">Current Environment</h3>
                                <p className={`text-3xl font-light ${currentConfig.color}`}>
                                    {currentConfig.label}
                                </p>
                            </div>

                            {/* Meter */}
                            <div className="space-y-4">
                                <div className="flex justify-between text-sm">
                                    <span className="text-red-400 flex items-center gap-1">
                                        <TrendingDown className="h-4 w-4" />
                                        Noise
                                    </span>
                                    <span className="text-green-400 flex items-center gap-1">
                                        Signal
                                        <TrendingUp className="h-4 w-4" />
                                    </span>
                                </div>
                                
                                <div className="relative h-3 bg-cosmic-navy-lighter rounded-full overflow-hidden">
                                    <div 
                                        className="absolute inset-0 bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 opacity-30"
                                    />
                                    <div 
                                        className="absolute top-1/2 -translate-y-1/2 w-1 h-6 bg-golden rounded-full transition-all duration-500"
                                        style={{ left: `${currentConfig.position}%` }}
                                    />
                                </div>

                                <div className="grid grid-cols-5 gap-2 text-xs text-center text-muted">
                                    <div>Noise Dominant</div>
                                    <div>Noise &gt; Signal</div>
                                    <div>Balanced</div>
                                    <div>Signal &gt; Noise</div>
                                    <div>Signal Dominant</div>
                                </div>
                            </div>

                            {/* Details */}
                            {state && (
                                <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-cosmic">
                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                            <Radio className="h-5 w-5 text-green-400" />
                                            <h4 className="text-lg font-medium text-light">Signal Indicators</h4>
                                        </div>
                                        {state.signal_indicators_count !== undefined && (
                                            <p className="text-sm text-muted">
                                                Count: <span className="text-light">{state.signal_indicators_count}</span>
                                            </p>
                                        )}
                                        {state.signal_details && (
                                            <p className="text-sm text-muted leading-relaxed">{state.signal_details}</p>
                                        )}
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center gap-2">
                                            <Radio className="h-5 w-5 text-red-400" />
                                            <h4 className="text-lg font-medium text-light">Noise Indicators</h4>
                                        </div>
                                        {state.noise_indicators_count !== undefined && (
                                            <p className="text-sm text-muted">
                                                Count: <span className="text-light">{state.noise_indicators_count}</span>
                                            </p>
                                        )}
                                        {state.noise_details && (
                                            <p className="text-sm text-muted leading-relaxed">{state.noise_details}</p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {state?.updated_date && (
                                <p className="text-xs text-muted text-center">
                                    Last updated: {new Date(state.updated_date).toLocaleDateString()}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}