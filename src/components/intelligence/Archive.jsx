import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Archive as ArchiveIcon, Info, Search } from 'lucide-react';

export default function Archive() {
    const [searchQuery, setSearchQuery] = useState('');

    const { data: articles = [] } = useQuery({
        queryKey: ['dailyIntelligence'],
        queryFn: () => base44.entities.DailyIntelligence.list('-published_date'),
    });

    const { data: narratives = [] } = useQuery({
        queryKey: ['narratives'],
        queryFn: () => base44.entities.Narrative.list(),
    });

    const { data: infrastructure = [] } = useQuery({
        queryKey: ['infrastructure'],
        queryFn: () => base44.entities.InfrastructureTracker.list('-date'),
    });

    // Combine all searchable content
    const allContent = [
        ...articles.map(a => ({ ...a, type: 'article', searchText: `${a.title} ${a.what_happened} ${a.ecosystem_category}` })),
        ...narratives.map(n => ({ ...n, type: 'narrative', searchText: `${n.name} ${n.what_it_is}` })),
        ...infrastructure.map(i => ({ ...i, type: 'infrastructure', searchText: `${i.institution} ${i.integration_type} ${i.category}` }))
    ];

    const filteredContent = searchQuery.trim()
        ? allContent.filter(item => 
            item.searchText.toLowerCase().includes(searchQuery.toLowerCase())
          )
        : allContent;

    const typeColors = {
        article: 'bg-blue-500/10 text-blue-400',
        narrative: 'bg-purple-500/10 text-purple-400',
        infrastructure: 'bg-green-500/10 text-green-400'
    };

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Knowledge Archive
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This section allows you to search past developments stored in the intelligence center including tokenization projects, institutional integrations, custody infrastructure, and stablecoin systems.
                    </p>
                </CardContent>
            </Card>

            {/* Search */}
            <Card className="bg-cosmic-navy-light border-cosmic">
                <CardContent className="p-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted" />
                        <Input
                            placeholder="Search tokenization, Chainlink, custody, stablecoins..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 bg-cosmic-navy-lighter border-cosmic text-light placeholder:text-muted"
                        />
                    </div>
                    <p className="text-xs text-muted mt-2">
                        {filteredContent.length} {filteredContent.length === 1 ? 'result' : 'results'} found
                    </p>
                </CardContent>
            </Card>

            {/* Results */}
            <div className="space-y-3">
                {filteredContent.length === 0 ? (
                    <Card className="bg-cosmic-navy-light border-cosmic">
                        <CardContent className="py-12 text-center">
                            <ArchiveIcon className="h-12 w-12 text-muted mx-auto mb-3" />
                            <p className="text-muted">No results found. Try a different search term.</p>
                        </CardContent>
                    </Card>
                ) : (
                    filteredContent.map((item, idx) => (
                        <motion.div
                            key={`${item.type}-${item.id}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.02 }}
                        >
                            <Card className="bg-cosmic-navy-light border-cosmic hover:border-golden/30 transition-all">
                                <CardContent className="p-5">
                                    <div className="flex items-start justify-between gap-3 mb-2">
                                        <h3 className="text-base font-medium text-light">
                                            {item.title || item.name || item.institution}
                                        </h3>
                                        <Badge className={typeColors[item.type]}>
                                            {item.type}
                                        </Badge>
                                    </div>
                                    <p className="text-sm text-muted line-clamp-2">
                                        {item.what_happened || item.what_it_is || item.explanation}
                                    </p>
                                    <div className="mt-2 flex gap-2 flex-wrap">
                                        {item.ecosystem_category && (
                                            <Badge variant="outline" className="text-xs border-cosmic text-muted">
                                                {item.ecosystem_category}
                                            </Badge>
                                        )}
                                        {item.category && (
                                            <Badge variant="outline" className="text-xs border-cosmic text-muted">
                                                {item.category}
                                            </Badge>
                                        )}
                                        {item.published_date && (
                                            <Badge variant="outline" className="text-xs border-cosmic text-muted">
                                                {item.published_date}
                                            </Badge>
                                        )}
                                        {item.date && (
                                            <Badge variant="outline" className="text-xs border-cosmic text-muted">
                                                {item.date}
                                            </Badge>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
}