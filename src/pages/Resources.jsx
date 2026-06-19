import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, FileText, Video, Wrench, BookOpen, Filter, SortAsc, ExternalLink } from 'lucide-react';
import StartHere from '@/components/intelligence/StartHere';
import Daily from '@/components/intelligence/Daily';
import Weekly from '@/components/intelligence/Weekly';
import Infrastructure from '@/components/intelligence/Infrastructure';
import Narratives from '@/components/intelligence/Narratives';
import SignalNoise from '@/components/intelligence/SignalNoise';
import CryptoGPS from '@/components/intelligence/CryptoGPS';
import GlobalMap from '@/components/intelligence/GlobalMap';
import CalmRoom from '@/components/intelligence/CalmRoom';
import Archive from '@/components/intelligence/Archive';

const RESOURCE_ICONS = {
    article: FileText,
    video: Video,
    tool: Wrench,
    guide: BookOpen,
    worksheet: FileText
};

export default function Resources() {
    const [activeTab, setActiveTab] = useState('start');
    const [searchQuery, setSearchQuery] = useState('');
    const [topicFilter, setTopicFilter] = useState('all');
    const [typeFilter, setTypeFilter] = useState('all');
    const [sortBy, setSortBy] = useState('date');
    const [selectedResource, setSelectedResource] = useState(null);

    const { data: resources = [], isLoading } = useQuery({
        queryKey: ['resources'],
        queryFn: () => base44.entities.Resource.list('-created_date'),
    });

    // Filter resources
    const filteredResources = resources.filter(resource => {
        const matchesTopic = topicFilter === 'all' || resource.pillar === topicFilter;
        const matchesType = typeFilter === 'all' || resource.category === typeFilter;
        
        return matchesTopic && matchesType;
    });

    // Sort resources
    const sortedResources = [...filteredResources].sort((a, b) => {
        if (sortBy === 'date') {
            return new Date(b.created_date) - new Date(a.created_date);
        } else if (sortBy === 'title') {
            return a.title.localeCompare(b.title);
        } else if (sortBy === 'difficulty') {
            const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
            return difficultyOrder[a.difficulty || 'beginner'] - difficultyOrder[b.difficulty || 'beginner'];
        }
        return 0;
    });

    const topicLabels = {
        'all': 'All Topics',
        'pillar1': 'Pillar 1: Personal Positioning',
        'pillar2': 'Pillar 2: Strategic Movement',
        'pillar3': 'Pillar 3: Tactical Navigation',
        'pillar4': 'Pillar 4: Personal Architecture',
        'pillar5': 'Pillar 5: Wealth Continuity',
        'general': 'General'
    };

    const difficultyColors = {
        beginner: 'text-green-400',
        intermediate: 'text-yellow-400',
        advanced: 'text-red-400'
    };

    const { data: user } = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            try { return await base44.auth.me(); } catch { return null; }
        }
    });

    const handleResourceClick = async (resource) => {
        // Track interaction
        if (user?.email) {
            const { PersonalizationEngine } = await import('@/components/PersonalizationEngine');
            await PersonalizationEngine.trackInteraction(
                user.email,
                'resource_view',
                resource.id,
                resource.category,
                { pillar: resource.pillar, difficulty: resource.difficulty }
            );
        }

        // If content is a URL, open in new tab
        if (resource.content?.startsWith('http')) {
            window.open(resource.content, '_blank');
        } else {
            // Otherwise show in modal
            setSelectedResource(resource);
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen bg-cosmic-navy px-6 py-12"
        >
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-4xl font-light text-light mb-3">Crypto Intelligence Center</h1>
                    <p className="text-muted mb-4">
                        Understand what's happening in the crypto ecosystem through clarity over hype, education over speculation, and systems over prices.
                    </p>
                    <div className="flex gap-3">
                        <Link to={createPageUrl('Tools')}>
                            <Button variant="outline" className="border-golden text-golden hover:bg-golden hover:text-cosmic-navy">
                                Decision Tools
                            </Button>
                        </Link>
                    </div>
                </motion.div>

                {/* Tabbed Interface */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                        <TabsList className="bg-cosmic-navy-light border border-cosmic p-1 w-full flex-wrap h-auto mb-8">
                            <TabsTrigger value="start" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Start Here</TabsTrigger>
                            <TabsTrigger value="daily" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Daily</TabsTrigger>
                            <TabsTrigger value="weekly" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Weekly</TabsTrigger>
                            <TabsTrigger value="infrastructure" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Infrastructure</TabsTrigger>
                            <TabsTrigger value="narratives" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Narratives</TabsTrigger>
                            <TabsTrigger value="signal" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Signal vs Noise</TabsTrigger>
                            <TabsTrigger value="gps" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Crypto GPS</TabsTrigger>
                            <TabsTrigger value="global" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Global Map</TabsTrigger>
                            <TabsTrigger value="calm" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Calm Room</TabsTrigger>
                            <TabsTrigger value="archive" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Archive</TabsTrigger>
                            <TabsTrigger value="library" className="data-[state=active]:bg-golden data-[state=active]:text-cosmic-navy text-muted">Resource Library</TabsTrigger>
                        </TabsList>

                        <TabsContent value="start">
                            <StartHere />
                        </TabsContent>

                        <TabsContent value="daily">
                            <Daily />
                        </TabsContent>

                        <TabsContent value="weekly">
                            <Weekly />
                        </TabsContent>

                        <TabsContent value="infrastructure">
                            <Infrastructure />
                        </TabsContent>

                        <TabsContent value="narratives">
                            <Narratives />
                        </TabsContent>

                        <TabsContent value="signal">
                            <SignalNoise />
                        </TabsContent>

                        <TabsContent value="gps">
                            <CryptoGPS />
                        </TabsContent>

                        <TabsContent value="global">
                            <GlobalMap />
                        </TabsContent>

                        <TabsContent value="calm">
                            <CalmRoom />
                        </TabsContent>

                        <TabsContent value="archive">
                            <Archive />
                        </TabsContent>

                        <TabsContent value="library">
                            {/* Original Resource Library Content */}
                            <div className="space-y-6">
                                {/* Filters */}
                                <div className="bg-cosmic-navy-light rounded-2xl p-6 border border-cosmic">
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="text-xs text-muted mb-2 block flex items-center gap-2">
                                <Filter className="h-3 w-3" />
                                Filter by Topic
                            </label>
                            <Select value={topicFilter} onValueChange={setTopicFilter}>
                                <SelectTrigger className="bg-cosmic-navy-lighter border-cosmic text-light">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(topicLabels).map(([value, label]) => (
                                        <SelectItem key={value} value={value}>{label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <label className="text-xs text-muted mb-2 block flex items-center gap-2">
                                <Filter className="h-3 w-3" />
                                Filter by Type
                            </label>
                            <Select value={typeFilter} onValueChange={setTypeFilter}>
                                <SelectTrigger className="bg-cosmic-navy-lighter border-cosmic text-light">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="all">All Types</SelectItem>
                                    <SelectItem value="article">Articles</SelectItem>
                                    <SelectItem value="video">Videos</SelectItem>
                                    <SelectItem value="tool">Tools</SelectItem>
                                    <SelectItem value="guide">Guides</SelectItem>
                                    <SelectItem value="worksheet">Worksheets</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <div>
                            <label className="text-xs text-muted mb-2 block flex items-center gap-2">
                                <SortAsc className="h-3 w-3" />
                                Sort by
                            </label>
                            <Select value={sortBy} onValueChange={setSortBy}>
                                <SelectTrigger className="bg-cosmic-navy-lighter border-cosmic text-light">
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="date">Date Added</SelectItem>
                                    <SelectItem value="title">Title (A-Z)</SelectItem>
                                    <SelectItem value="difficulty">Difficulty</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>

                    {/* Active Filters Summary */}
                    {(topicFilter !== 'all' || typeFilter !== 'all') && (
                        <div className="mt-4 flex items-center gap-2 text-sm">
                            <span className="text-muted">Active filters:</span>
                            {topicFilter !== 'all' && (
                                <span className="px-2 py-1 rounded bg-cosmic-navy-lighter text-light">
                                    {topicLabels[topicFilter]}
                                </span>
                            )}
                            {typeFilter !== 'all' && (
                                <span className="px-2 py-1 rounded bg-cosmic-navy-lighter text-light capitalize">
                                    {typeFilter}s
                                </span>
                            )}
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    setTopicFilter('all');
                                    setTypeFilter('all');
                                }}
                                className="text-golden hover:text-golden-dark"
                            >
                                Clear all
                            </Button>
                        </div>
                    )}
                                </div>

                                {/* Results Count */}
                                <div className="mb-6">
                    <p className="text-muted text-sm">
                        {sortedResources.length} {sortedResources.length === 1 ? 'resource' : 'resources'} found
                    </p>
                </div>

                                {/* Resources Grid */}
                                {isLoading ? (
                    <div className="text-center py-12">
                        <div className="text-muted">Loading resources...</div>
                    </div>
                ) : sortedResources.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-12"
                    >
                        <BookOpen className="h-16 w-16 text-muted mx-auto mb-4" />
                        <p className="text-light text-lg mb-2">No resources found</p>
                        <p className="text-muted">Try adjusting your filters or search query</p>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {sortedResources.map((resource, idx) => {
                                const Icon = RESOURCE_ICONS[resource.category] || FileText;
                                
                                return (
                                    <motion.div
                                        key={resource.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ delay: idx * 0.05 }}
                                        className="bg-cosmic-navy-light rounded-2xl p-6 border border-cosmic hover:border-golden/50 transition-all group"
                                    >
                                        <div className="flex items-start gap-3 mb-3">
                                            <div className="p-2 rounded-lg bg-cosmic-navy-lighter group-hover:bg-golden/10 transition-colors">
                                                <Icon className="h-5 w-5 text-golden" />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="text-lg font-medium text-light mb-1 group-hover:text-golden transition-colors">
                                                    {resource.title}
                                                </h3>
                                                <div className="flex items-center gap-2 text-xs">
                                                    <span className="text-muted capitalize">{resource.category}</span>
                                                    {resource.difficulty && (
                                                        <>
                                                            <span className="text-muted">•</span>
                                                            <span className={difficultyColors[resource.difficulty]}>
                                                                {resource.difficulty}
                                                            </span>
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        <p className="text-muted text-sm leading-relaxed mb-4">
                                            {resource.description}
                                        </p>

                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-muted">
                                                {topicLabels[resource.pillar] || 'General'}
                                            </span>
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                onClick={() => handleResourceClick(resource)}
                                                className="border-golden text-golden hover:bg-golden hover:text-cosmic-navy"
                                            >
                                                {resource.content?.startsWith('http') ? (
                                                    <><ExternalLink className="h-3 w-3 mr-1" /> Open</>
                                                ) : (
                                                    'View'
                                                )}
                                            </Button>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                                )}
                            </div>
                        </TabsContent>
                    </Tabs>
                </motion.div>

                {/* Resource Content Modal */}
                <Dialog open={!!selectedResource} onOpenChange={() => setSelectedResource(null)}>
                    <DialogContent className="max-w-3xl bg-cosmic-navy-light border-cosmic text-light">
                        <DialogHeader>
                            <DialogTitle className="text-2xl text-light">{selectedResource?.title}</DialogTitle>
                        </DialogHeader>
                        <div className="mt-4">
                            <div className="prose prose-invert max-w-none">
                                <p className="text-muted whitespace-pre-wrap leading-relaxed">
                                    {selectedResource?.content}
                                </p>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>
        </motion.div>
    );
}