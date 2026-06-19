import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Building2, Info, Filter } from 'lucide-react';

export default function Infrastructure() {
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { data: infrastructure = [], isLoading } = useQuery({
        queryKey: ['infrastructure'],
        queryFn: () => base44.entities.InfrastructureTracker.list('-date'),
    });

    const filteredInfra = infrastructure.filter(item => 
        categoryFilter === 'all' || item.category === categoryFilter
    );

    const categoryColors = {
        banking: 'bg-blue-500/10 text-blue-400',
        tokenization: 'bg-purple-500/10 text-purple-400',
        custody: 'bg-green-500/10 text-green-400',
        payment: 'bg-yellow-500/10 text-yellow-400',
        oracle: 'bg-pink-500/10 text-pink-400',
        'cross-chain': 'bg-cyan-500/10 text-cyan-400',
        settlement: 'bg-indigo-500/10 text-indigo-400'
    };

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Infrastructure Tracker
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This section shows which institutions and companies are building the crypto financial system through bank integrations, tokenization platforms, custody infrastructure, payment networks, oracle integrations, cross-chain infrastructure, and settlement systems.
                    </p>
                </CardContent>
            </Card>

            {/* Filter */}
            <Card className="bg-cosmic-navy-light border-cosmic">
                <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                        <Filter className="h-4 w-4 text-muted" />
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-64 bg-cosmic-navy-lighter border-cosmic text-light">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="banking">Banking Integration</SelectItem>
                                <SelectItem value="tokenization">Tokenization</SelectItem>
                                <SelectItem value="custody">Custody Services</SelectItem>
                                <SelectItem value="payment">Payment Networks</SelectItem>
                                <SelectItem value="oracle">Oracle Infrastructure</SelectItem>
                                <SelectItem value="cross-chain">Cross-Chain</SelectItem>
                                <SelectItem value="settlement">Settlement Systems</SelectItem>
                            </SelectContent>
                        </Select>
                        <span className="text-sm text-muted">
                            {filteredInfra.length} {filteredInfra.length === 1 ? 'entry' : 'entries'}
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* Infrastructure Entries */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading infrastructure...</div>
            ) : filteredInfra.length === 0 ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        No infrastructure entries available yet. Check back soon.
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredInfra.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.03 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic hover:border-golden/30 transition-all h-full">
                                <CardContent className="p-5 space-y-3">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <Building2 className="h-5 w-5 text-golden" />
                                            <h3 className="text-lg font-medium text-light">{item.institution}</h3>
                                        </div>
                                        <Badge className={categoryColors[item.category]}>
                                            {item.category}
                                        </Badge>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <div>
                                            <span className="text-muted">Integration Type:</span>{' '}
                                            <span className="text-light">{item.integration_type}</span>
                                        </div>
                                        <div>
                                            <span className="text-muted">Blockchain:</span>{' '}
                                            <span className="text-light">{item.blockchain_used}</span>
                                        </div>
                                        {item.country && (
                                            <div>
                                                <span className="text-muted">Location:</span>{' '}
                                                <span className="text-light">{item.country}</span>
                                            </div>
                                        )}
                                        <div>
                                            <span className="text-muted">Date:</span>{' '}
                                            <span className="text-light">{item.date}</span>
                                        </div>
                                    </div>

                                    <div className="pt-2 border-t border-cosmic">
                                        <p className="text-sm text-muted leading-relaxed mb-2">{item.explanation}</p>
                                        {item.why_it_matters && (
                                            <p className="text-xs text-golden italic">💡 {item.why_it_matters}</p>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}