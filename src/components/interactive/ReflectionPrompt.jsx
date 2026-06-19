import { useState } from 'react';
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Lightbulb } from 'lucide-react';

export default function ReflectionPrompt({ prompt }) {
    const [response, setResponse] = useState('');
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        // Store in localStorage for persistence
        const reflections = JSON.parse(localStorage.getItem('untangled_reflections') || '[]');
        reflections.push({
            prompt,
            response,
            date: new Date().toISOString()
        });
        localStorage.setItem('untangled_reflections', JSON.stringify(reflections));
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    return (
        <div className="my-8 p-6 rounded-2xl bg-cosmic-navy-light border border-golden/20">
            <div className="flex items-start gap-3 mb-4">
                <Lightbulb className="h-5 w-5 text-golden mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-lg font-medium text-light mb-2">Reflect</h3>
                    <p className="text-muted">{prompt}</p>
                </div>
            </div>
            
            <Textarea
                value={response}
                onChange={(e) => setResponse(e.target.value)}
                placeholder="Write your thoughts here..."
                className="min-h-[120px] bg-cosmic-navy-lighter border-cosmic text-light mb-3 resize-none"
            />
            
            <Button
                onClick={handleSave}
                disabled={!response.trim() || saved}
                className="bg-golden hover:bg-golden-dark text-cosmic-navy"
            >
                {saved ? 'Saved!' : 'Save Reflection'}
            </Button>
        </div>
    );
}