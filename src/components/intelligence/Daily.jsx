import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar, ExternalLink, Info } from 'lucide-react';

export default function Daily() {
    const [selectedArticle, setSelectedArticle] = useState(null);

    const { data: articles = [], isLoading } = useQuery({
        queryKey: ['dailyIntelligence'],
        queryFn: () => base44.entities.DailyIntelligence.list('-published_date', 30),
    });

    const categoryColors = {
        infrastructure: 'bg-blue-500/10 text-blue-400',
        institutional: 'bg-purple-500/10 text-purple-400',
        protocol: 'bg-green-500/10 text-green-400',
        regulatory: 'bg-yellow-500/10 text-yellow-400',
        tokenization: 'bg-pink-500/10 text-pink-400',
        payment: 'bg-cyan-500/10 text-cyan-400',
        custody: 'bg-indigo-500/10 text-indigo-400',
        oracle: 'bg-orange-500/10 text-orange-400',
        'cross-chain': 'bg-red-500/10 text-red-400'
    };

    return (
        <div className="space-y-6">
            {/* Information Block */}
            <Card className="bg-cosmic-navy-light border-golden/30">
                <CardHeader>
                    <CardTitle className="text-xl text-golden flex items-center gap-3">
                        <Info className="h-5 w-5" />
                        Daily Ecosystem Intelligence
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted leading-relaxed">
                        This section provides daily explanations of important developments in the crypto ecosystem. It focuses on infrastructure, institutional adoption, and meaningful changes.
                    </p>
                </CardContent>
            </Card>

            {/* Articles */}
            {isLoading ? (
                <div className="text-center py-12 text-muted">Loading intelligence...</div>
            ) : articles.length === 0 ? (
                <Card className="bg-cosmic-navy-light border-cosmic">
                    <CardContent className="py-12 text-center text-muted">
                        No daily intelligence available yet. Check back soon.
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-4">
                    {articles.map((article, idx) => (
                        <motion.div
                            key={article.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                        >
                            <Card 
                                className="bg-cosmic-navy-light border-cosmic hover:border-golden/50 transition-all cursor-pointer"
                                onClick={() => setSelectedArticle(article)}
                            >
                                <CardContent className="p-6">
                                    <div className="flex items-start justify-between gap-4 mb-3">
                                        <h3 className="text-lg font-medium text-light flex-1">{article.title}</h3>
                                        <div className="flex items-center gap-2">
                                            <Badge className={categoryColors[article.ecosystem_category]}>
                                                {article.ecosystem_category}
                                            </Badge>
                                            <Badge variant="outline" className="border-golden/30 text-golden">
                                                {article.cycle_stage}
                                            </Badge>
                                        </div>
                                    </div>
                                    
                                    <p className="text-muted text-sm mb-3 line-clamp-2">{article.what_happened}</p>
                                    
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2 text-xs text-muted">
                                            <Calendar className="h-3 w-3" />
                                            {article.published_date}
                                        </div>
                                        <span className="text-xs text-golden">Read full article →</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Article Detail Dialog */}
            <Dialog open={!!selectedArticle} onOpenChange={() => setSelectedArticle(null)}>
                <DialogContent className="max-w-4xl bg-cosmic-navy-light border-cosmic text-light max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl text-light mb-4">{selectedArticle?.title}</DialogTitle>
                        <div className="flex gap-2 mb-4">
                            <Badge className={categoryColors[selectedArticle?.ecosystem_category]}>
                                {selectedArticle?.ecosystem_category}
                            </Badge>
                            <Badge variant="outline" className="border-golden/30 text-golden">
                                {selectedArticle?.cycle_stage}
                            </Badge>
                        </div>
                    </DialogHeader>
                    
                    {selectedArticle && (
                        <div className="space-y-6 mt-4">
                            {/* Context Panel */}
                            <Card className="bg-cosmic-navy-lighter border-golden/20">
                                <CardContent className="p-4 space-y-2 text-sm">
                                    <div><span className="text-muted">Category:</span> <span className="text-light">{selectedArticle.ecosystem_category}</span></div>
                                    <div><span className="text-muted">Cycle Stage:</span> <span className="text-light">{selectedArticle.cycle_stage}</span></div>
                                    {selectedArticle.related_assets?.length > 0 && (
                                        <div><span className="text-muted">Related Assets:</span> <span className="text-light">{selectedArticle.related_assets.join(', ')}</span></div>
                                    )}
                                </CardContent>
                            </Card>

                            {/* Main Content */}
                            <div className="space-y-4">
                                <div>
                                    <h4 className="text-golden font-medium mb-2">What Happened</h4>
                                    <p className="text-muted leading-relaxed">{selectedArticle.what_happened}</p>
                                </div>

                                <div>
                                    <h4 className="text-golden font-medium mb-2">Why It Matters</h4>
                                    <p className="text-muted leading-relaxed">{selectedArticle.why_it_matters}</p>
                                </div>

                                {selectedArticle.what_it_means && (
                                    <>
                                        <div className="border-t border-cosmic pt-4">
                                            <h3 className="text-lg text-light font-medium mb-4">Beginner Breakdown</h3>
                                        </div>

                                        <div>
                                            <h4 className="text-golden font-medium mb-2">What This Actually Means</h4>
                                            <p className="text-muted leading-relaxed">{selectedArticle.what_it_means}</p>
                                        </div>

                                        {selectedArticle.ecosystem_effect && (
                                            <div>
                                                <h4 className="text-golden font-medium mb-2">How It Affects the Crypto Ecosystem</h4>
                                                <p className="text-muted leading-relaxed">{selectedArticle.ecosystem_effect}</p>
                                            </div>
                                        )}

                                        {selectedArticle.world_effect && (
                                            <div>
                                                <h4 className="text-golden font-medium mb-2">How It Could Affect the World</h4>
                                                <p className="text-muted leading-relaxed">{selectedArticle.world_effect}</p>
                                            </div>
                                        )}

                                        {selectedArticle.personal_effect && (
                                            <div>
                                                <h4 className="text-golden font-medium mb-2">How It Affects Us</h4>
                                                <p className="text-muted leading-relaxed">{selectedArticle.personal_effect}</p>
                                            </div>
                                        )}
                                    </>
                                )}

                                {selectedArticle.sixty_second_takeaway && (
                                    <div className="bg-cosmic-navy-lighter rounded-lg p-4 border border-golden/20">
                                        <h4 className="text-golden font-medium mb-2">60-Second Takeaway</h4>
                                        <p className="text-muted leading-relaxed">{selectedArticle.sixty_second_takeaway}</p>
                                    </div>
                                )}

                                {selectedArticle.sources?.length > 0 && (
                                    <div className="border-t border-cosmic pt-4">
                                        <h4 className="text-golden font-medium mb-2 flex items-center gap-2">
                                            <ExternalLink className="h-4 w-4" />
                                            Sources Used
                                        </h4>
                                        <div className="space-y-1">
                                            {selectedArticle.sources.map((source, idx) => (
                                                <a 
                                                    key={idx} 
                                                    href={source} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="text-sm text-muted hover:text-golden transition-colors block"
                                                >
                                                    {source}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}