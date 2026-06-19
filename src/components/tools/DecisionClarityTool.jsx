import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function DecisionClarityTool() {
    const [answers, setAnswers] = useState({
        timeHorizon: null,
        cashPosition: null,
        emotionalState: null,
        hasEmergencyFund: null
    });
    const [showGuidance, setShowGuidance] = useState(false);
    const [showInfo, setShowInfo] = useState(true);

    const questions = [
        {
            key: 'timeHorizon',
            question: 'When might you need this money?',
            options: [
                { value: 'soon', label: 'Within 6 months' },
                { value: 'medium', label: '6 months - 2 years' },
                { value: 'long', label: '2+ years from now' }
            ]
        },
        {
            key: 'emotionalState',
            question: 'How do you feel right now?',
            options: [
                { value: 'anxious', label: 'Anxious or uncertain' },
                { value: 'curious', label: 'Curious but calm' },
                { value: 'neutral', label: 'Neutral and steady' }
            ]
        },
        {
            key: 'hasEmergencyFund',
            question: 'Do you have 3-6 months of expenses saved separately?',
            options: [
                { value: 'yes', label: 'Yes, fully covered' },
                { value: 'partial', label: 'Partially covered' },
                { value: 'no', label: 'Not yet' }
            ]
        },
        {
            key: 'cashPosition',
            question: 'Is this money you can afford to not access?',
            options: [
                { value: 'yes', label: 'Yes, I won\'t need it' },
                { value: 'maybe', label: 'Possibly, but unsure' },
                { value: 'no', label: 'No, I might need it soon' }
            ]
        }
    ];

    const handleAnswer = (key, value) => {
        setAnswers(prev => ({ ...prev, [key]: value }));
    };

    const allAnswered = Object.values(answers).every(a => a !== null);

    const getGuidance = () => {
        // Risk factors
        const hasRisk = 
            answers.timeHorizon === 'soon' ||
            answers.emotionalState === 'anxious' ||
            answers.hasEmergencyFund === 'no' ||
            answers.cashPosition === 'no';

        if (hasRisk) {
            return {
                type: 'caution',
                title: 'Consider waiting',
                message: 'Based on your answers, this may not be the right moment for volatile investments. Understanding before acting protects you.',
                suggestions: [
                    'Build emergency fund first (3-6 months expenses)',
                    'Continue learning without pressure to act',
                    'Wait until emotional clarity returns'
                ]
            };
        } else if (answers.cashPosition === 'maybe' || answers.hasEmergencyFund === 'partial') {
            return {
                type: 'moderate',
                title: 'Proceed with awareness',
                message: 'You have some foundation, but consider strengthening your position before increasing exposure.',
                suggestions: [
                    'Only invest amounts you can truly afford to lose',
                    'Complete emergency fund if possible',
                    'Keep learning to build confidence'
                ]
            };
        } else {
            return {
                type: 'ready',
                title: 'You have a foundation',
                message: 'Your answers suggest you have thought through key considerations. Continue learning to deepen understanding.',
                suggestions: [
                    'Review security and self-custody lessons',
                    'Understand the specific risks of what you\'re considering',
                    'No rush—understanding compounds over time'
                ]
            };
        }
    };

    const guidance = showGuidance ? getGuidance() : null;

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h2 className="text-2xl font-light text-light mb-3">Decision Clarity Tool</h2>
                <p className="text-muted leading-relaxed">
                    This tool helps you understand your position before acting. It doesn't tell you what to do—it helps you recognize where you are.
                </p>
            </div>

            {showInfo && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="bg-cosmic-navy-light rounded-xl p-6 border border-cosmic mb-6"
                >
                    <div className="flex items-start justify-between mb-4">
                        <h3 className="text-lg font-medium text-golden">What This Tool Does</h3>
                        <button 
                            onClick={() => setShowInfo(false)}
                            className="text-muted hover:text-light text-sm"
                        >
                            Hide
                        </button>
                    </div>
                    
                    <div className="space-y-4 text-sm">
                        <div>
                            <div className="text-light font-medium mb-1">Definition:</div>
                            <div className="text-muted">
                                A decision-readiness assessment that checks if you're making a choice from clarity or confusion.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">What It's For:</div>
                            <div className="text-muted">
                                Prevents reactive decisions during market volatility by revealing your true motivations and knowledge gaps.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">How to Use It:</div>
                            <div className="text-muted">
                                Answer each question honestly about a specific decision you're considering (buying, selling, or holding). Based on your answers, you'll get tailored guidance on whether to proceed or pause.
                            </div>
                        </div>
                        
                        <div>
                            <div className="text-light font-medium mb-1">Helpful Analogy:</div>
                            <div className="text-muted">
                                Think of this like a pre-flight checklist for pilots. Before taking off, you verify every system is ready—not because you're scared, but because thoroughness prevents avoidable mistakes. This tool does the same for your financial decisions.
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {!showInfo && (
                <button 
                    onClick={() => setShowInfo(true)}
                    className="text-sm text-golden hover:text-golden-light mb-4"
                >
                    Show tool explanation
                </button>
            )}

            <div className="space-y-6 mb-8">
                {questions.map((q, idx) => (
                    <motion.div
                        key={q.key}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                    >
                        <Card className="bg-cosmic-navy-light border-cosmic">
                            <CardHeader>
                                <CardTitle className="text-lg font-medium text-light">
                                    {q.question}
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-2">
                                    {q.options.map(option => (
                                        <button
                                            key={option.value}
                                            onClick={() => handleAnswer(q.key, option.value)}
                                            className={`w-full text-left p-4 rounded-xl border transition-all ${
                                                answers[q.key] === option.value
                                                    ? 'border-golden bg-golden/10 text-light'
                                                    : 'border-cosmic bg-cosmic-navy-lighter text-muted hover:border-golden/50 hover:text-light'
                                            }`}
                                        >
                                            {option.label}
                                        </button>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                ))}
            </div>

            {allAnswered && !showGuidance && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <Button
                        onClick={() => setShowGuidance(true)}
                        className="bg-golden hover:bg-golden-dark text-cosmic-navy px-8 py-6 text-lg"
                    >
                        Show My Position
                    </Button>
                </motion.div>
            )}

            {showGuidance && guidance && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8"
                >
                    <Card className={`border-2 ${
                        guidance.type === 'caution' ? 'border-red-500/50 bg-red-500/5' :
                        guidance.type === 'moderate' ? 'border-yellow-500/50 bg-yellow-500/5' :
                        'border-green-500/50 bg-green-500/5'
                    }`}>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                {guidance.type === 'caution' ? (
                                    <AlertCircle className="h-6 w-6 text-red-400" />
                                ) : guidance.type === 'moderate' ? (
                                    <AlertCircle className="h-6 w-6 text-yellow-400" />
                                ) : (
                                    <CheckCircle2 className="h-6 w-6 text-green-400" />
                                )}
                                <CardTitle className="text-xl text-light">{guidance.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted mb-4 leading-relaxed">{guidance.message}</p>
                            
                            <div className="space-y-2">
                                <p className="text-sm font-medium text-light mb-2">Consider:</p>
                                {guidance.suggestions.map((suggestion, idx) => (
                                    <div key={idx} className="flex items-start gap-2">
                                        <span className="text-golden mt-1">•</span>
                                        <span className="text-sm text-muted">{suggestion}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-6 pt-6 border-t border-cosmic">
                                <p className="text-xs text-muted italic">
                                    This is guidance, not advice. Your situation is unique. Understanding your position helps you make decisions that fit your circumstances.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="text-center mt-6">
                        <Button
                            variant="outline"
                            onClick={() => {
                                setAnswers({
                                    timeHorizon: null,
                                    cashPosition: null,
                                    emotionalState: null,
                                    hasEmergencyFund: null
                                });
                                setShowGuidance(false);
                            }}
                            className="border-golden text-golden hover:bg-golden hover:text-cosmic-navy"
                        >
                            Start Over
                        </Button>
                    </div>
                </motion.div>
            )}
        </div>
    );
}