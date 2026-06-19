import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Wind, Info } from 'lucide-react';

export default function CalmRoom() {
    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Calm Room - Volatility Coach
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This feature helps you stay calm during major market volatility by explaining what actually changed. It activates during large market drops, price spikes, major liquidation events, or extreme social media hype.
                    </p>
                </CardContent>
            </Card>

            {/* Calm Room Content */}
            <Card className="bg-cosmic-navy-light border-cosmic">
                <CardContent className="p-8 text-center space-y-6">
                    <Wind className="h-16 w-16 text-golden mx-auto" />
                    
                    <div>
                        <h3 className="text-2xl font-light text-light mb-3">
                            Markets Are Currently Stable
                        </h3>
                        <p className="text-muted max-w-2xl mx-auto leading-relaxed">
                            The Calm Room activates automatically during periods of significant volatility. When markets experience sharp movements, this space will provide context, perspective, and guidance to help you stay grounded.
                        </p>
                    </div>

                    <div className="bg-cosmic-navy-lighter rounded-xl p-6 border border-cosmic max-w-2xl mx-auto">
                        <h4 className="text-lg font-medium text-golden mb-3">When Volatility Strikes, We'll Help You:</h4>
                        <div className="space-y-2 text-left text-sm text-muted">
                            <p>✓ Understand what just happened</p>
                            <p>✓ Identify if anything fundamentally changed</p>
                            <p>✓ Separate signal from noise</p>
                            <p>✓ Review historical context</p>
                            <p>✓ Focus on what matters right now</p>
                            <p>✓ Ignore what doesn't</p>
                            <p>✓ Stay calm and oriented</p>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-cosmic">
                        <p className="text-sm text-muted italic">
                            "Volatility is the price of admission. Understanding is the edge."
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}