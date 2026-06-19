import { CheckCircle2 } from 'lucide-react';

export default function ActionableStep({ title, steps, example }) {
    return (
        <div className="bg-cosmic-navy-lighter rounded-xl p-6 border border-golden/20 my-8">
            <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="h-5 w-5 text-golden" />
                <h3 className="text-lg font-medium text-golden">{title}</h3>
            </div>
            
            <div className="space-y-3 mb-4">
                {steps.map((step, idx) => (
                    <div key={idx} className="flex gap-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-golden/20 flex items-center justify-center text-golden text-sm font-medium">
                            {idx + 1}
                        </div>
                        <p className="text-light text-sm leading-relaxed pt-0.5">{step}</p>
                    </div>
                ))}
            </div>
            
            {example && (
                <div className="bg-cosmic-navy rounded-lg p-4 border-l-4 border-golden/50 mt-4">
                    <p className="text-sm text-muted">
                        <span className="text-golden font-medium">Example: </span>
                        {example}
                    </p>
                </div>
            )}
        </div>
    );
}