import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { cn } from "@/lib/utils";
import { Loader2, ChevronDown, ChevronUp } from 'lucide-react';

const ToolIndicator = ({ toolCall }) => {
    const [expanded, setExpanded] = useState(false);
    const status = toolCall?.status || 'pending';
    const isRunning = status === 'running' || status === 'in_progress' || status === 'pending';
    
    return (
        <div className="mt-2 text-xs">
            <button
                onClick={() => !isRunning && setExpanded(!expanded)}
                className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all",
                    "bg-cosmic-navy-lighter text-muted",
                    !isRunning && "hover:bg-cosmic-navy-light cursor-pointer"
                )}
            >
                {isRunning ? (
                    <Loader2 className="h-3 w-3 animate-spin text-stone-400" />
                ) : (
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                )}
                <span className="text-stone-600">
                    {isRunning ? 'Thinking...' : 'Referenced information'}
                </span>
                {!isRunning && toolCall.results && (
                    expanded ? <ChevronUp className="h-3 w-3 ml-auto" /> : <ChevronDown className="h-3 w-3 ml-auto" />
                )}
            </button>
        </div>
    );
};

export default function MessageBubble({ message, isStreaming }) {
    const isUser = message.role === 'user';
    
    return (
        <div className={cn(
            "flex gap-4",
            isUser ? "justify-end" : "justify-start"
        )}>
            {!isUser && (
                <div className="h-8 w-8 rounded-xl bg-golden/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="h-2 w-2 rounded-full bg-golden" />
                </div>
            )}
            
            <div className={cn(
                "max-w-[80%] md:max-w-[70%]",
                isUser && "flex flex-col items-end"
            )}>
                {message.content && (
                    <div className={cn(
                        "rounded-2xl px-5 py-3",
                        isUser 
                            ? "bg-golden text-cosmic-navy" 
                            : "bg-cosmic-navy-light border border-cosmic"
                    )}>
                        {isUser ? (
                            <p className="text-[15px] leading-relaxed font-medium">{message.content}</p>
                        ) : (
                            <div className="text-[15px] leading-relaxed text-light">
                                <ReactMarkdown 
                                    className="prose prose-sm prose-invert max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
                                    components={{
                                        p: ({ children }) => <p className="my-2 leading-relaxed text-light">{children}</p>,
                                        strong: ({ children }) => <strong className="font-semibold text-golden">{children}</strong>,
                                        em: ({ children }) => <em className="text-muted not-italic">{children}</em>,
                                        ul: ({ children }) => <ul className="my-2 ml-4 space-y-1">{children}</ul>,
                                        ol: ({ children }) => <ol className="my-2 ml-4 space-y-1 list-decimal">{children}</ol>,
                                        li: ({ children }) => <li className="text-muted">{children}</li>,
                                        blockquote: ({ children }) => (
                                            <blockquote className="border-l-2 border-golden/30 pl-4 my-3 text-muted italic">
                                                {children}
                                            </blockquote>
                                        ),
                                    }}
                                >
                                    {message.content}
                                </ReactMarkdown>
                            </div>
                        )}
                    </div>
                )}
                
                {isStreaming && !message.content && (
                    <div className="bg-cosmic-navy-light border border-cosmic rounded-2xl px-5 py-3">
                        <div className="flex items-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin text-golden" />
                            <span className="text-muted text-sm">Thinking...</span>
                        </div>
                    </div>
                )}
                
                {message.tool_calls?.length > 0 && (
                    <div className="mt-1">
                        {message.tool_calls.map((toolCall, idx) => (
                            <ToolIndicator key={idx} toolCall={toolCall} />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}