/**
 * Recommendation Engine - AI-powered content and strategy recommendations
 * Provides personalized recommendations based on user data and performance patterns
 */

class RecommendationEngine {
    constructor() {
        this.contentAnalyzer = new ContentAnalyzer();
        this.recommendations = [];
        this.userProfile = null;
        this.performanceData = null;
    }

    /**
     * Initialize the recommendation engine with user data
     */
    initialize(userData) {
        this.userProfile = this.buildUserProfile(userData);
        this.performanceData = this.analyzePerformance(userData);
        this.generateRecommendations();
        return this.recommendations;
    }

    /**
     * Build user profile from data
     */
    buildUserProfile(userData) {
        const posts = userData.posts || [];
        const connections = userData.connections || [];
        const reactions = userData.reactions || [];

        // Analyze posting patterns
        const postingFrequency = this.calculatePostingFrequency(posts);
        const contentTypes = this.analyzeContentTypes(posts);
        const engagementPatterns = this.analyzeEngagementPatterns(posts, reactions);
        const networkAnalysis = this.analyzeNetwork(connections);

        return {
            totalPosts: posts.length,
            totalConnections: connections.length,
            postingFrequency,
            contentTypes,
            engagementPatterns,
            networkAnalysis,
            activeMonths: this.getActiveMonths(posts),
            averagePostLength: posts.length > 0 ? posts.reduce((sum, post) => sum + (post.content || '').length, 0) / posts.length : 0
        };
    }

    /**
     * Calculate posting frequency patterns
     */
    calculatePostingFrequency(posts) {
        if (posts.length === 0) return { daily: 0, weekly: 0, monthly: 0 };

        const sortedPosts = posts.sort((a, b) => new Date(a.date || a.publishedAt) - new Date(b.date || b.publishedAt));
        const firstPost = new Date(sortedPosts[0].date || sortedPosts[0].publishedAt);
        const lastPost = new Date(sortedPosts[sortedPosts.length - 1].date || sortedPosts[sortedPosts.length - 1].publishedAt);
        
        const daysDiff = Math.max(1, (lastPost - firstPost) / (1000 * 60 * 60 * 24));
        const weeksDiff = daysDiff / 7;
        const monthsDiff = daysDiff / 30;

        return {
            daily: posts.length / daysDiff,
            weekly: posts.length / weeksDiff,
            monthly: posts.length / monthsDiff,
            totalDays: Math.round(daysDiff)
        };
    }

    /**
     * Analyze content types distribution
     */
    analyzeContentTypes(posts) {
        const types = {};
        posts.forEach(post => {
            const contentType = this.contentAnalyzer.classifyContentType(post.content || post.text || '');
            types[contentType] = (types[contentType] || 0) + 1;
        });

        const total = posts.length;
        const percentages = {};
        Object.keys(types).forEach(type => {
            percentages[type] = (types[type] / total) * 100;
        });

        return { counts: types, percentages };
    }

    /**
     * Analyze engagement patterns
     */
    analyzeEngagementPatterns(posts, reactions) {
        const patterns = {
            avgLikes: 0,
            avgComments: 0,
            avgShares: 0,
            bestPerformingType: null,
            bestPerformingTime: null,
            engagementTrend: 'stable'
        };

        if (posts.length === 0) return patterns;

        // Calculate averages
        let totalLikes = 0, totalComments = 0, totalShares = 0;
        const timePerformance = {};
        const typePerformance = {};

        posts.forEach(post => {
            const likes = post.likes || post.reactions?.like || 0;
            const comments = post.comments || post.reactions?.comment || 0;
            const shares = post.shares || post.reactions?.share || 0;

            totalLikes += likes;
            totalComments += comments;
            totalShares += shares;

            // Time analysis
            const postDate = new Date(post.date || post.publishedAt);
            const hour = postDate.getHours();
            const timeSlot = hour < 6 ? 'night' : hour < 12 ? 'morning' : hour < 18 ? 'afternoon' : 'evening';
            
            if (!timePerformance[timeSlot]) timePerformance[timeSlot] = { total: 0, count: 0 };
            timePerformance[timeSlot].total += likes + comments + shares;
            timePerformance[timeSlot].count++;

            // Type analysis
            const contentType = this.contentAnalyzer.classifyContentType(post.content || post.text || '');
            if (!typePerformance[contentType]) typePerformance[contentType] = { total: 0, count: 0 };
            typePerformance[contentType].total += likes + comments + shares;
            typePerformance[contentType].count++;
        });

        patterns.avgLikes = Math.round(totalLikes / posts.length);
        patterns.avgComments = Math.round(totalComments / posts.length);
        patterns.avgShares = Math.round(totalShares / posts.length);

        // Find best performing time and type
        let bestTimeScore = 0, bestTypeScore = 0;
        Object.keys(timePerformance).forEach(time => {
            const avgScore = timePerformance[time].total / timePerformance[time].count;
            if (avgScore > bestTimeScore) {
                bestTimeScore = avgScore;
                patterns.bestPerformingTime = time;
            }
        });

        Object.keys(typePerformance).forEach(type => {
            const avgScore = typePerformance[type].total / typePerformance[type].count;
            if (avgScore > bestTypeScore) {
                bestTypeScore = avgScore;
                patterns.bestPerformingType = type;
            }
        });

        return patterns;
    }

    /**
     * Analyze network connections
     */
    analyzeNetwork(connections) {
        const industries = {};
        const companies = {};
        const locations = {};

        connections.forEach(connection => {
            // Industry analysis
            if (connection.industry) {
                industries[connection.industry] = (industries[connection.industry] || 0) + 1;
            }

            // Company analysis
            if (connection.company) {
                companies[connection.company] = (companies[connection.company] || 0) + 1;
            }

            // Location analysis
            if (connection.location) {
                locations[connection.location] = (locations[connection.location] || 0) + 1;
            }
        });

        return {
            topIndustries: this.getTopEntries(industries, 5),
            topCompanies: this.getTopEntries(companies, 5),
            topLocations: this.getTopEntries(locations, 5),
            totalConnections: connections.length
        };
    }

    /**
     * Get top entries from an object
     */
    getTopEntries(obj, limit = 5) {
        return Object.entries(obj)
            .sort(([,a], [,b]) => b - a)
            .slice(0, limit)
            .map(([key, value]) => ({ name: key, count: value }));
    }

    /**
     * Get active months from posts
     */
    getActiveMonths(posts) {
        const months = new Set();
        posts.forEach(post => {
            const date = new Date(post.date || post.publishedAt);
            const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
            months.add(monthKey);
        });
        return months.size;
    }

    /**
     * Analyze overall performance
     */
    analyzePerformance(userData) {
        const posts = userData.posts || [];
        if (posts.length === 0) return null;

        const contentAnalysis = this.contentAnalyzer.analyzePosts(posts);
        
        return {
            contentQuality: contentAnalysis.summary,
            growthTrend: this.calculateGrowthTrend(posts),
            engagementHealth: this.assessEngagementHealth(posts),
            contentConsistency: this.assessContentConsistency(posts)
        };
    }

    /**
     * Calculate growth trend
     */
    calculateGrowthTrend(posts) {
        if (posts.length < 2) return 'insufficient_data';

        const sortedPosts = posts.sort((a, b) => new Date(a.date || a.publishedAt) - new Date(b.date || b.publishedAt));
        const midpoint = Math.floor(sortedPosts.length / 2);
        
        const firstHalf = sortedPosts.slice(0, midpoint);
        const secondHalf = sortedPosts.slice(midpoint);

        const firstHalfAvg = this.calculateAverageEngagement(firstHalf);
        const secondHalfAvg = this.calculateAverageEngagement(secondHalf);

        if (secondHalfAvg > firstHalfAvg * 1.1) return 'growing';
        if (secondHalfAvg < firstHalfAvg * 0.9) return 'declining';
        return 'stable';
    }

    /**
     * Calculate average engagement for posts
     */
    calculateAverageEngagement(posts) {
        if (posts.length === 0) return 0;
        
        const totalEngagement = posts.reduce((sum, post) => {
            return sum + (post.likes || 0) + (post.comments || 0) + (post.shares || 0);
        }, 0);
        
        return totalEngagement / posts.length;
    }

    /**
     * Assess engagement health
     */
    assessEngagementHealth(posts) {
        const avgEngagement = this.calculateAverageEngagement(posts);
        const avgConnections = 500; // Assumed average for calculation
        const engagementRate = (avgEngagement / avgConnections) * 100;

        if (engagementRate > 5) return 'excellent';
        if (engagementRate > 2) return 'good';
        if (engagementRate > 1) return 'fair';
        return 'needs_improvement';
    }

    /**
     * Assess content consistency
     */
    assessContentConsistency(posts) {
        if (posts.length < 3) return 'insufficient_data';

        const intervals = [];
        const sortedPosts = posts.sort((a, b) => new Date(a.date || a.publishedAt) - new Date(b.date || b.publishedAt));
        
        for (let i = 1; i < sortedPosts.length; i++) {
            const prevDate = new Date(sortedPosts[i-1].date || sortedPosts[i-1].publishedAt);
            const currDate = new Date(sortedPosts[i].date || sortedPosts[i].publishedAt);
            const daysDiff = (currDate - prevDate) / (1000 * 60 * 60 * 24);
            intervals.push(daysDiff);
        }

        const avgInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
        const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - avgInterval, 2), 0) / intervals.length;
        const standardDeviation = Math.sqrt(variance);
        
        const consistencyScore = Math.max(0, 100 - (standardDeviation / avgInterval) * 100);
        
        if (consistencyScore > 80) return 'very_consistent';
        if (consistencyScore > 60) return 'consistent';
        if (consistencyScore > 40) return 'somewhat_consistent';
        return 'inconsistent';
    }

    /**
     * Generate comprehensive recommendations
     */
    generateRecommendations() {
        this.recommendations = [];

        if (!this.userProfile || !this.performanceData) {
            return this.recommendations;
        }

        // Content recommendations
        this.recommendations.push(...this.generateContentRecommendations());

        // Timing recommendations
        this.recommendations.push(...this.generateTimingRecommendations());

        // Engagement recommendations
        this.recommendations.push(...this.generateEngagementRecommendations());

        // Growth recommendations
        this.recommendations.push(...this.generateGrowthRecommendations());

        // Sort by priority
        this.recommendations.sort((a, b) => {
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });

        return this.recommendations;
    }

    /**
     * Generate content-specific recommendations
     */
    generateContentRecommendations() {
        const recommendations = [];
        const contentTypes = this.userProfile.contentTypes.percentages;
        const avgScore = this.performanceData.contentQuality.avgScore;

        // Content quality recommendations
        if (avgScore < 60) {
            recommendations.push({
                type: 'content_quality',
                priority: 'high',
                title: 'Improve Content Quality',
                description: 'Your content quality score is below average. Focus on creating more engaging, well-structured posts.',
                actionItems: [
                    'Use more engaging headlines and opening lines',
                    'Include relevant hashtags (3-5 per post)',
                    'Add clear calls-to-action',
                    'Share personal insights and experiences'
                ],
                impact: 'high'
            });
        }

        // Content diversity recommendations
        const dominantType = Object.keys(contentTypes).reduce((a, b) => contentTypes[a] > contentTypes[b] ? a : b);
        if (contentTypes[dominantType] > 70) {
            recommendations.push({
                type: 'content_diversity',
                priority: 'medium',
                title: 'Diversify Your Content',
                description: `${Math.round(contentTypes[dominantType])}% of your posts are ${dominantType}. Mix in different content types for better engagement.`,
                actionItems: [
                    'Share industry insights and trends',
                    'Post behind-the-scenes content',
                    'Ask questions to engage your audience',
                    'Share success stories and case studies'
                ],
                impact: 'medium'
            });
        }

        // Hashtag recommendations
        const avgHashtags = this.performanceData.contentQuality.topHashtags.length;
        if (avgHashtags < 3) {
            recommendations.push({
                type: 'hashtag_usage',
                priority: 'medium',
                title: 'Improve Hashtag Strategy',
                description: 'You\'re not using enough hashtags. Strategic hashtag use can increase your content\'s discoverability.',
                actionItems: [
                    'Research trending hashtags in your industry',
                    'Use 3-5 relevant hashtags per post',
                    'Mix popular and niche hashtags',
                    'Create a branded hashtag for your content'
                ],
                impact: 'medium'
            });
        }

        return recommendations;
    }

    /**
     * Generate timing recommendations
     */
    generateTimingRecommendations() {
        const recommendations = [];
        const frequency = this.userProfile.postingFrequency;
        const bestTime = this.userProfile.engagementPatterns.bestPerformingTime;

        // Posting frequency recommendations
        if (frequency.weekly < 1) {
            recommendations.push({
                type: 'posting_frequency',
                priority: 'high',
                title: 'Increase Posting Frequency',
                description: 'You\'re posting less than once per week. Consistent posting is key to LinkedIn success.',
                actionItems: [
                    'Aim for 2-3 posts per week',
                    'Create a content calendar',
                    'Batch create content in advance',
                    'Set reminders to post regularly'
                ],
                impact: 'high'
            });
        } else if (frequency.weekly > 7) {
            recommendations.push({
                type: 'posting_frequency',
                priority: 'medium',
                title: 'Optimize Posting Frequency',
                description: 'You\'re posting very frequently. Quality over quantity often performs better.',
                actionItems: [
                    'Focus on creating higher-quality posts',
                    'Reduce frequency to 3-5 posts per week',
                    'Spend more time on engagement with comments',
                    'Analyze which posts perform best'
                ],
                impact: 'medium'
            });
        }

        // Timing optimization
        if (bestTime) {
            recommendations.push({
                type: 'optimal_timing',
                priority: 'low',
                title: `Post More During ${bestTime}`,
                description: `Your ${bestTime} posts perform best. Consider scheduling more content during this time.`,
                actionItems: [
                    `Schedule important posts during ${bestTime}`,
                    'Test different times within this period',
                    'Use LinkedIn\'s scheduling feature',
                    'Monitor engagement patterns over time'
                ],
                impact: 'low'
            });
        }

        return recommendations;
    }

    /**
     * Generate engagement recommendations
     */
    generateEngagementRecommendations() {
        const recommendations = [];
        const engagementHealth = this.performanceData.engagementHealth;
        const avgComments = this.userProfile.engagementPatterns.avgComments;

        if (engagementHealth === 'needs_improvement' || engagementHealth === 'fair') {
            recommendations.push({
                type: 'engagement_improvement',
                priority: 'high',
                title: 'Boost Engagement Rates',
                description: 'Your posts aren\'t generating enough engagement. Focus on creating more interactive content.',
                actionItems: [
                    'Ask questions in your posts',
                    'Respond to all comments quickly',
                    'Share controversial (but professional) opinions',
                    'Use polls and other interactive features',
                    'Tag relevant people in your posts'
                ],
                impact: 'high'
            });
        }

        if (avgComments < 2) {
            recommendations.push({
                type: 'comment_engagement',
                priority: 'medium',
                title: 'Encourage More Comments',
                description: 'Your posts receive few comments. Comments are crucial for LinkedIn algorithm visibility.',
                actionItems: [
                    'End posts with specific questions',
                    'Share personal experiences that others can relate to',
                    'Ask for advice or opinions',
                    'Create "fill in the blank" style posts',
                    'Engage with others\' content to build relationships'
                ],
                impact: 'medium'
            });
        }

        return recommendations;
    }

    /**
     * Generate growth recommendations
     */
    generateGrowthRecommendations() {
        const recommendations = [];
        const growthTrend = this.performanceData.growthTrend;
        const consistency = this.performanceData.contentConsistency;

        if (growthTrend === 'declining') {
            recommendations.push({
                type: 'growth_recovery',
                priority: 'high',
                title: 'Reverse Declining Performance',
                description: 'Your engagement has been declining. Time to refresh your content strategy.',
                actionItems: [
                    'Analyze your best-performing posts and replicate their style',
                    'Engage more actively with your network',
                    'Share more valuable, actionable insights',
                    'Consider collaborating with others in your industry',
                    'Update your LinkedIn profile and activity'
                ],
                impact: 'high'
            });
        }

        if (consistency === 'inconsistent' || consistency === 'somewhat_consistent') {
            recommendations.push({
                type: 'consistency_improvement',
                priority: 'medium',
                title: 'Improve Posting Consistency',
                description: 'Irregular posting hurts your visibility. The LinkedIn algorithm favors consistent creators.',
                actionItems: [
                    'Create a content calendar',
                    'Use scheduling tools',
                    'Batch create content weekly',
                    'Set up posting reminders',
                    'Plan content themes for each day'
                ],
                impact: 'medium'
            });
        }

        // Network growth recommendations
        if (this.userProfile.totalConnections < 500) {
            recommendations.push({
                type: 'network_growth',
                priority: 'medium',
                title: 'Expand Your Network',
                description: 'A larger network increases your content\'s reach and engagement potential.',
                actionItems: [
                    'Connect with colleagues and industry peers',
                    'Engage with others\' content before connecting',
                    'Attend virtual networking events',
                    'Join relevant LinkedIn groups',
                    'Send personalized connection requests'
                ],
                impact: 'medium'
            });
        }

        return recommendations;
    }

    /**
     * Get recommendations by type
     */
    getRecommendationsByType(type) {
        return this.recommendations.filter(rec => rec.type === type);
    }

    /**
     * Get recommendations by priority
     */
    getRecommendationsByPriority(priority) {
        return this.recommendations.filter(rec => rec.priority === priority);
    }

    /**
     * Get top recommendations
     */
    getTopRecommendations(limit = 5) {
        return this.recommendations.slice(0, limit);
    }
}

// Make RecommendationEngine available globally
window.RecommendationEngine = RecommendationEngine;
