import { useState, useRef, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Send, Loader2 } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function ChatInput({ onSend, disabled, placeholder }) {
    const [message, setMessage] = useState('');
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 150) + 'px';
        }
    }, [message]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSend(message.trim());
            setMessage('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <div className={cn(
                "flex items-end gap-3 bg-cosmic-navy-light border border-cosmic rounded-2xl p-2",
                "focus-within:border-golden/50 transition-all"
            )}>
                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder || "What's on your mind?"}
                    disabled={disabled}
                    rows={1}
                    className={cn(
                        "flex-1 resize-none bg-transparent px-3 py-2 text-[15px] text-light",
                        "placeholder:text-muted focus:outline-none",
                        "min-h-[44px] max-h-[150px]"
                    )}
                />
                <Button
                    type="submit"
                    disabled={!message.trim() || disabled}
                    className={cn(
                        "h-10 w-10 rounded-xl bg-golden hover:bg-golden-dark transition-all text-cosmic-navy",
                        "disabled:opacity-50 disabled:cursor-not-allowed",
                        "flex items-center justify-center flex-shrink-0"
                    )}
                >
                    {disabled ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                        <Send className="h-4 w-4" />
                    )}
                </Button>
            </div>
            <p className="text-xs text-muted mt-2 text-center">
                This is education, not financial advice. Take your time.
            </p>
        </form>
    );
}