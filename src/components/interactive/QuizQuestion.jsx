import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuizQuestion({ question, options, correctAnswer, explanation }) {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);

    const handleAnswer = (answer) => {
        setSelectedAnswer(answer);
        setShowResult(true);
    };

    const isCorrect = selectedAnswer === correctAnswer;

    return (
        <div className="my-8 p-6 rounded-2xl bg-cosmic-navy-light border border-cosmic">
            <h3 className="text-lg font-medium text-light mb-4">Quick Check</h3>
            <p className="text-muted mb-4">{question}</p>
            
            <div className="space-y-3 mb-4">
                {options.map((option, idx) => (
                    <button
                        key={idx}
                        onClick={() => !showResult && handleAnswer(option)}
                        disabled={showResult}
                        className={`w-full text-left p-4 rounded-xl border transition-all ${
                            showResult
                                ? option === correctAnswer
                                    ? 'border-green-500 bg-green-500/10 text-light'
                                    : option === selectedAnswer
                                    ? 'border-red-500 bg-red-500/10 text-muted'
                                    : 'border-cosmic bg-cosmic-navy-lighter text-muted'
                                : 'border-cosmic bg-cosmic-navy-lighter hover:border-golden text-light cursor-pointer'
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <span>{option}</span>
                            {showResult && option === correctAnswer && (
                                <CheckCircle2 className="h-5 w-5 text-green-500" />
                            )}
                            {showResult && option === selectedAnswer && option !== correctAnswer && (
                                <XCircle className="h-5 w-5 text-red-500" />
                            )}
                        </div>
                    </button>
                ))}
            </div>

            <AnimatePresence>
                {showResult && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="p-4 rounded-xl bg-cosmic-navy-lighter"
                    >
                        <p className={`font-medium mb-2 ${isCorrect ? 'text-green-500' : 'text-red-500'}`}>
                            {isCorrect ? 'Correct!' : 'Not quite.'}
                        </p>
                        <p className="text-muted text-sm">{explanation}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}