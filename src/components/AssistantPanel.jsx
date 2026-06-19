import { useState, useEffect, useRef } from 'react';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import MessageBubble from '@/components/chat/MessageBubble';
import ChatInput from '@/components/chat/ChatInput';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

export default function AssistantPanel() {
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
        mutationFn: async (data) => base44.entities.UserLearningProfile.update(learningProfile.id, data),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['learningProfile'] })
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
        if (message.includes('legacy') || message.includes('inheritance') || message.includes('generational') || message.includes('family wealth')) topics.push('continuity');
        if (message.includes('crypto') || message.includes('bitcoin') || message.includes('ethereum') || message.includes('blockchain')) topics.push('crypto');
        if (message.includes('system') || message.includes('structure') || message.includes('architecture') || message.includes('design')) topics.push('architecture');
        if (message.includes('ownership') || message.includes('custody') || message.includes('keys') || message.includes('wallet')) topics.push('ownership');
        if (message.includes('compound') || message.includes('preservation') || message.includes('saving')) topics.push('foundation');
        return topics;
    };

    const detectStruggle = (userMessage) => {
        const message = userMessage.toLowerCase();
        const struggles = [];
        if ((message.includes('decentraliz') || message.includes('centraliz')) && (message.includes('confus') || message.includes('understand') || message.includes('explain') || message.includes('what') || message.includes("don't get"))) struggles.push('decentralization');
        if ((message.includes('blockchain') || message.includes('chain')) && (message.includes('confus') || message.includes('understand') || message.includes('explain') || message.includes('what') || message.includes('how does'))) struggles.push('blockchain');
        if ((message.includes('ownership') || message.includes('custody')) && (message.includes('confus') || message.includes('understand') || message.includes('explain'))) struggles.push('ownership');
        return struggles;
    };

    const handleSend = async (content) => {
        if (!conversation) return;
        setIsSending(true);

        if (learningProfile) {
            const interests = detectTopicInterest(content);
            const struggles = detectStruggle(content);
            if (interests.length > 0 || struggles.length > 0) {
                const updatedInterests = [...new Set([...(learningProfile.interests || []), ...interests])];
                const updatedStruggles = [...new Set([...(learningProfile.struggles || []), ...struggles])];
                updateLearningProfileMutation.mutate({ interests: updatedInterests, struggles: updatedStruggles, last_active_date: new Date().toISOString() });
            }
        }

        await base44.agents.addMessage(conversation, { role: 'user', content });
    };

    const quickStarters = [
        "Cycles & timing",
        "News & claims",
        "Where should I start?",
        "How do I verify information?"
    ];

    if (!isLoadingUser && !user) {
        return (
            <div className="h-full flex items-center justify-center px-5">
                <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="text-center">
                    <div className="h-12 w-12 rounded-2xl bg-golden/10 mx-auto mb-4 flex items-center justify-center">
                        <div className="h-3 w-3 rounded-full bg-golden" />
                    </div>
                    <h3 className="text-lg font-light text-light mb-2">Ask Untangled</h3>
                    <p className="text-sm text-muted leading-relaxed mb-5">
                        Sign in to use the assistant and save your conversations.
                    </p>
                    <div className="space-y-2">
                        <button
                            onClick={() => navigate('/login')}
                            className="w-full rounded-xl bg-golden px-4 py-3 text-sm font-semibold text-cosmic-navy"
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => navigate('/Learn')}
                            className="w-full rounded-xl border border-cosmic px-4 py-3 text-sm font-semibold text-muted"
                        >
                            Explore Free Lessons
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4">
                {isLoading ? (
                    <div className="flex items-center justify-center h-full">
                        <div className="h-8 w-8 rounded-xl bg-golden/20 animate-pulse" />
                    </div>
                ) : messages.length === 0 ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6 pt-4">
                        <div className="text-center">
                            <h3 className="text-lg font-light text-light mb-2">What are you trying to understand?</h3>
                            <p className="text-sm text-muted">Ask anything. No question is too basic.</p>
                        </div>
                        <div className="space-y-2">
                            {quickStarters.map((starter, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(starter)}
                                    className="w-full text-left px-4 py-3 bg-cosmic-navy-light border border-cosmic rounded-xl text-muted hover:border-golden/50 hover:text-golden transition-all text-sm"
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
                            <MessageBubble message={{ role: 'assistant', content: '' }} isStreaming={true} />
                        )}
                    </>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="flex-shrink-0 px-4 py-3 border-t border-cosmic bg-cosmic-navy/80 backdrop-blur-sm">
                <ChatInput onSend={handleSend} disabled={isSending || isLoading} placeholder="Type your question..." />
            </div>
        </div>
    );
}
