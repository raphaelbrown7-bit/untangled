import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, Info, Filter, MapPin } from 'lucide-react';

export default function GlobalMap() {
    const [countryFilter, setCountryFilter] = useState('all');
    const [categoryFilter, setCategoryFilter] = useState('all');

    const { data: infrastructure = [], isLoading } = useQuery({
        queryKey: ['infrastructure'],
        queryFn: () => base44.entities.InfrastructureTracker.list('-date'),
    });

    // Get unique countries
    const countries = ['all', ...new Set(infrastructure.filter(i => i.country).map(i => i.country))];

    const filteredInfra = infrastructure.filter(item => {
        const matchesCountry = countryFilter === 'all' || item.country === countryFilter;
        const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
        return matchesCountry && matchesCategory && item.country;
    });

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
                        Global Crypto Integration Map
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This map shows where blockchain adoption is happening around the world including banking integration, tokenization projects, payment infrastructure, custody services, stablecoin systems, government blockchain programs, oracle infrastructure, and cross-chain systems.
                    </p>
                </CardContent>
            </Card>

            {/* Filters */}
            <Card className="bg-cosmic-navy-light border-cosmic">
                <CardContent className="p-4">
                    <div className="flex flex-wrap items-center gap-4">
                        <Filter className="h-4 w-4 text-muted" />
                        
                        <Select value={countryFilter} onValueChange={setCountryFilter}>
                            <SelectTrigger className="w-48 bg-cosmic-navy-lighter border-cosmic text-light">
                                <SelectValue placeholder="All Countries" />
                            </SelectTrigger>
                            <SelectContent>
                                {countries.map(country => (
                                    <SelectItem key={country} value={country}>
                                        {country === 'all' ? 'All Countries' : country}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>

                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-48 bg-cosmic-navy-lighter border-cosmic text-light">
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Categories</SelectItem>
                                <SelectItem value="banking">Banking Integration</SelectItem>
                                <SelectItem value="tokenization">Tokenization</SelectItem>
                                <SelectItem value="custody">Custody Services</SelectItem>
                                <SelectItem value="payment">Payment Infrastructure</SelectItem>
                                <SelectItem value="oracle">Oracle Infrastructure</SelectItem>
                                <SelectItem value="cross-chain">Cross-Chain</SelectItem>
                                <SelectItem value="settlement">Settlement Systems</SelectItem>
                            </SelectContent>
                        </Select>

                        <span className="text-sm text-muted">
                            {filteredInfra.length} {filteredInfra.length === 1 ? 'location' : 'locations'}
                        </span>
                    </div>
                </CardContent>
            </Card>

            {/* Map Markers */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading global map...</div>
            ) : filteredInfra.length === 0 ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        No global integrations match your filters. Try adjusting your selection.
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-3">
                    {filteredInfra.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.03 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic hover:border-golden/30 transition-all">
                                <CardContent className="p-5">
                                    <div className="flex items-start gap-4">
                                        <MapPin className="h-5 w-5 text-golden flex-shrink-0 mt-1" />
                                        <div className="flex-1 space-y-3">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-lg font-medium text-light mb-1">{item.institution}</h3>
                                                    <p className="text-sm text-muted">{item.country}</p>
                                                </div>
                                                <Badge className={categoryColors[item.category]}>
                                                    {item.category}
                                                </Badge>
                                            </div>

                                            <div className="space-y-1 text-sm">
                                                <div>
                                                    <span className="text-muted">Integration:</span>{' '}
                                                    <span className="text-light">{item.integration_type}</span>
                                                </div>
                                                <div>
                                                    <span className="text-muted">Blockchain:</span>{' '}
                                                    <span className="text-light">{item.blockchain_used}</span>
                                                </div>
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
                                        </div>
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