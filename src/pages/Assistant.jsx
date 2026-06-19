import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import MessageBubble from '@/components/chat/MessageBubble';
import ChatInput from '@/components/chat/ChatInput';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

export default function Assistant() {
    const [conversation, setConversation] = useState(null);
    const [messages, setMessages] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSending, setIsSending] = useState(false);
    const messagesEndRef = useRef(null);
    const queryClient = useQueryClient();
    const navigate = useNavigate();

    const { data: user, isLoading: isLoadingUser } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        },
        retry: false,
    });

    const { data: learningProfile } = useQuery({
        queryKey: ['learningProfile', user?.email],
        queryFn: async () => {
            const results = await base44.entities.UserLearningProfile.filter({ user_email: user.email });
            if (results.length === 0) {
                return await base44.entities.UserLearningProfile.create({
                    user_email: user.email,
                    interests: [],
                    struggles: [],
                    completed_modules: [],
                    time_spent_per_topic: {}
                });
            }
            return results[0];
        },
        enabled: !!user
    });

    const updateLearningProfileMutation = useMutation({
        mutationFn: async (data) => {
            return await base44.entities.UserLearningProfile.update(learningProfile.id, data);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['learningProfile'] });
        }
    });

    useEffect(() => {
        if (isLoadingUser) return;
        if (!user) {
            setIsLoading(false);
            return;
        }
        initConversation();
    }, [isLoadingUser, user]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const initConversation = async () => {
        setIsLoading(true);
        try {
            const newConversation = await base44.agents.createConversation({
                agent_name: 'guide',
                metadata: { name: 'Untangled Session' }
            });
            setConversation(newConversation);
            setMessages([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        if (!conversation?.id) return;
        
        const unsubscribe = base44.agents.subscribeToConversation(conversation.id, (data) => {
            setMessages(data.messages || []);
            const lastMessage = data.messages?.[data.messages.length - 1];
            if (lastMessage?.role === 'assistant' && lastMessage?.content) {
                setIsSending(false);
            }
        });
        
        return () => unsubscribe();
    }, [conversation?.id]);

    const detectTopicInterest = (userMessage) => {
        const message = userMessage.toLowerCase();
        const topics = [];

        // Detect interests
        if (message.includes('legacy') || message.includes('inheritance') || message.includes('generational') || message.includes('family wealth')) {
            topics.push('continuity');
        }
        if (message.includes('crypto') || message.includes('bitcoin') || message.includes('ethereum') || message.includes('blockchain')) {
            topics.push('crypto');
        }
        if (message.includes('system') || message.includes('structure') || message.includes('architecture') || message.includes('design')) {
            topics.push('architecture');
        }
        if (message.includes('ownership') || message.includes('custody') || message.includes('keys') || message.includes('wallet')) {
            topics.push('ownership');
        }
        if (message.includes('compound') || message.includes('preservation') || message.includes('saving')) {
            topics.push('foundation');
        }

        return topics;
    };

    const detectStruggle = (userMessage) => {
        const message = userMessage.toLowerCase();
        const struggles = [];

        // Detect confusion/struggle patterns
        if ((message.includes('decentraliz') || message.includes('centraliz')) && 
            (message.includes('confus') || message.includes('understand') || message.includes('explain') || message.includes('what') || message.includes('don\'t get'))) {
            struggles.push('decentralization');
        }
        if ((message.includes('blockchain') || message.includes('chain')) && 
            (message.includes('confus') || message.includes('understand') || message.includes('explain') || message.includes('what') || message.includes('how does'))) {
            struggles.push('blockchain');
        }
        if ((message.includes('ownership') || message.includes('custody')) && 
            (message.includes('confus') || message.includes('understand') || message.includes('explain'))) {
            struggles.push('ownership');
        }

        return struggles;
    };

    const handleSend = async (content) => {
        if (!conversation) return;
        setIsSending(true);
        
        // Track interests and struggles
        if (learningProfile) {
            const interests = detectTopicInterest(content);
            const struggles = detectStruggle(content);

            if (interests.length > 0 || struggles.length > 0) {
                const currentInterests = learningProfile.interests || [];
                const currentStruggles = learningProfile.struggles || [];

                const updatedInterests = [...new Set([...currentInterests, ...interests])];
                const updatedStruggles = [...new Set([...currentStruggles, ...struggles])];

                updateLearningProfileMutation.mutate({
                    interests: updatedInterests,
                    struggles: updatedStruggles,
                    last_active_date: new Date().toISOString()
                });
            }
        }

        await base44.agents.addMessage(conversation, {
            role: 'user',
            content
        });
    };

    const quickStarters = [
        "Cycles & timing",
        "News & claims",
        "Where should I start?",
        "How do I verify information?"
    ];

    if (!isLoadingUser && !user) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-md w-full text-center rounded-2xl border border-cosmic bg-cosmic-navy-light/70 px-6 py-10"
                >
                    <div className="h-14 w-14 rounded-2xl bg-golden/10 mx-auto mb-5 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-golden" />
                    </div>
                    <h1 className="text-2xl font-light text-light mb-3">Ask Untangled</h1>
                    <p className="text-muted leading-relaxed mb-6">
                        Sign in to use the assistant and save your conversations. You can keep learning free lessons any time.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <button
                            onClick={() => navigate('/login')}
                            className="flex-1 rounded-xl bg-golden px-4 py-3 text-sm font-semibold text-cosmic-navy"
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => navigate('/Learn')}
                            className="flex-1 rounded-xl border border-cosmic px-4 py-3 text-sm font-semibold text-muted"
                        >
                            Explore Free Lessons
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto px-4 py-8">
                <div className="max-w-3xl mx-auto space-y-6">
                    {isLoading ? (
                        <div className="text-center py-12">
                            <div className="h-10 w-10 rounded-xl bg-golden/20 mx-auto animate-pulse" />
                            <p className="mt-4 text-muted">Getting ready...</p>
                        </div>
                    ) : messages.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-12"
                        >
                            <div className="text-center mb-12">
                                <div className="h-16 w-16 rounded-2xl bg-golden/10 mx-auto mb-6 flex items-center justify-center">
                                    <div className="h-4 w-4 rounded-full bg-golden" />
                                </div>
                                <h2 className="text-2xl font-light text-light mb-4">
                                    What are you trying to understand right now?
                                </h2>
                                <p className="text-muted max-w-md mx-auto">
                                    Ask anything. No question is too basic.
                                </p>
                            </div>
                            
                            <div className="space-y-3 max-w-md mx-auto">
                                <p className="text-sm text-muted text-center mb-4">
                                    Or start with one of these:
                                </p>
                                {quickStarters.map((starter, i) => (
                                    <button
                                        key={i}
                                        onClick={() => handleSend(starter)}
                                        className="w-full text-left px-5 py-4 bg-cosmic-navy-light border border-cosmic rounded-xl text-muted hover:border-golden/50 hover:text-golden transition-all"
                                    >
                                        {starter}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <>
                            {messages.map((message, idx) => (
                                <MessageBubble
                                    key={idx}
                                    message={message}
                                    isStreaming={isSending && idx === messages.length - 1 && message.role === 'assistant'}
                                />
                            ))}
                            {isSending && messages[messages.length - 1]?.role === 'user' && (
                                <MessageBubble
                                    message={{ role: 'assistant', content: '' }}
                                    isStreaming={true}
                                />
                            )}
                        </>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            
            {/* Input Area */}
            <div className="sticky bottom-0 px-4 py-4 bg-cosmic-navy/80 backdrop-blur-sm border-t border-cosmic">
                <div className="max-w-3xl mx-auto">
                    <ChatInput
                        onSend={handleSend}
                        disabled={isSending || isLoading}
                        placeholder="Type your question..."
                    />
                </div>
            </div>
        </div>
    );
}
