/**
 * LinkedIn Analytics Pro - Metrics Calculator
 * Calculates various analytics metrics from processed data
 */

class MetricsCalculator {
    constructor() {
        this.cache = new Map();
        this.cacheTimeout = 5 * 60 * 1000; // 5 minutes
    }

    /**
     * Calculate all metrics for dashboard
     */
    calculateDashboardMetrics(data) {
        const cacheKey = 'dashboard_metrics';
        const cached = this.getFromCache(cacheKey);
        if (cached) return cached;

        const metrics = {
            overview: this.calculateOverviewMetrics(data),
            engagement: this.calculateEngagementMetrics(data),
            growth: this.calculateGrowthMetrics(data),
            network: this.calculateNetworkMetrics(data),
            content: this.calculateContentMetrics(data),
            trends: this.calculateTrendMetrics(data)
        };

        this.setCache(cacheKey, metrics);
        return metrics;
    }

    /**
     * Calculate overview metrics
     */
    calculateOverviewMetrics(data) {
        const connections = data.connections?.processed || [];
        const posts = data.posts?.processed || [];
        const reactions = data.reactions?.processed || [];
        const messages = data.messages?.processed || [];

        console.log('MetricsCalculator: Overview data counts:', {
            connections: connections.length,
            posts: posts.length,
            reactions: reactions.length,
            messages: messages.length
        });

        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const previousThirtyDays = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        // Current period counts
        const currentConnections = connections.filter(c => c.connectedOn && c.connectedOn >= thirtyDaysAgo).length;
        const currentPosts = posts.filter(p => p.date && p.date >= thirtyDaysAgo).length;
        const currentReactions = reactions.filter(r => r.date && r.date >= thirtyDaysAgo).length;
        const currentMessages = messages.filter(m => m.date && m.date >= thirtyDaysAgo && m.isFromMe).length;

        // Previous period counts for comparison
        const previousConnections = connections.filter(c => 
            c.connectedOn && c.connectedOn >= previousThirtyDays && c.connectedOn < thirtyDaysAgo
        ).length;
        const previousPosts = posts.filter(p => 
            p.date && p.date >= previousThirtyDays && p.date < thirtyDaysAgo
        ).length;
        const previousReactions = reactions.filter(r => 
            r.date && r.date >= previousThirtyDays && r.date < thirtyDaysAgo
        ).length;
        const previousMessages = messages.filter(m => 
            m.date && m.date >= previousThirtyDays && m.date < thirtyDaysAgo && m.isFromMe
        ).length;

        return {
            totalConnections: {
                value: connections.length,
                change: this.calculatePercentageChange(currentConnections, previousConnections),
                trend: this.getTrend(currentConnections, previousConnections)
            },
            totalPosts: {
                value: posts.length,
                change: this.calculatePercentageChange(currentPosts, previousPosts),
                trend: this.getTrend(currentPosts, previousPosts)
            },
            totalReactions: {
                value: reactions.length,
                change: this.calculatePercentageChange(currentReactions, previousReactions),
                trend: this.getTrend(currentReactions, previousReactions)
            },
            messagesSent: {
                value: messages.filter(m => m.isFromMe).length,
                change: this.calculatePercentageChange(currentMessages, previousMessages),
                trend: this.getTrend(currentMessages, previousMessages)
            }
        };
    }

    /**
     * Calculate engagement metrics
     */
    calculateEngagementMetrics(data) {
        const posts = data.posts?.processed || [];
        const reactions = data.reactions?.processed || [];
        const messages = data.messages?.processed || [];

        if (posts.length === 0) {
            return {
                engagementRate: { value: 0, change: 0, trend: 'neutral' },
                avgReactionsPerPost: { value: 0, change: 0, trend: 'neutral' },
                responseRate: { value: 0, change: 0, trend: 'neutral' }
            };
        }

        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const previousThirtyDays = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        // Current period metrics
        const currentPosts = posts.filter(p => p.date && p.date >= thirtyDaysAgo);
        const currentReactions = reactions.filter(r => r.date && r.date >= thirtyDaysAgo);
        const currentEngagementRate = currentPosts.length > 0 ? 
            currentPosts.reduce((sum, p) => sum + p.engagementScore, 0) / currentPosts.length : 0;

        // Previous period metrics
        const previousPosts = posts.filter(p => 
            p.date && p.date >= previousThirtyDays && p.date < thirtyDaysAgo
        );
        const previousReactions = reactions.filter(r => 
            r.date && r.date >= previousThirtyDays && r.date < thirtyDaysAgo
        );
        const previousEngagementRate = previousPosts.length > 0 ? 
            previousPosts.reduce((sum, p) => sum + p.engagementScore, 0) / previousPosts.length : 0;

        // Response rate calculation
        const sentMessages = messages.filter(m => m.isFromMe);
        const receivedMessages = messages.filter(m => !m.isFromMe);
        const responseRate = sentMessages.length > 0 ? receivedMessages.length / sentMessages.length : 0;

        return {
            engagementRate: {
                value: currentEngagementRate,
                change: this.calculatePercentageChange(currentEngagementRate, previousEngagementRate),
                trend: this.getTrend(currentEngagementRate, previousEngagementRate)
            },
            avgReactionsPerPost: {
                value: currentPosts.length > 0 ? currentReactions.length / currentPosts.length : 0,
                change: this.calculatePercentageChange(
                    currentPosts.length > 0 ? currentReactions.length / currentPosts.length : 0,
                    previousPosts.length > 0 ? previousReactions.length / previousPosts.length : 0
                ),
                trend: this.getTrend(currentReactions.length, previousReactions.length)
            },
            responseRate: {
                value: responseRate,
                change: 0, // Would need historical data to calculate
                trend: 'neutral'
            }
        };
    }

    /**
     * Calculate growth metrics
     */
    calculateGrowthMetrics(data) {
        const connections = data.connections?.processed || [];
        
        if (connections.length === 0) {
            return {
                networkGrowth: { value: 0, change: 0, trend: 'neutral' },
                monthlyGrowthRate: { value: 0, change: 0, trend: 'neutral' },
                growthVelocity: { value: 0, change: 0, trend: 'neutral' }
            };
        }

        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

        const last30Days = connections.filter(c => c.connectedOn && c.connectedOn >= thirtyDaysAgo).length;
        const previous30Days = connections.filter(c => 
            c.connectedOn && c.connectedOn >= sixtyDaysAgo && c.connectedOn < thirtyDaysAgo
        ).length;
        const last90Days = connections.filter(c => c.connectedOn && c.connectedOn >= ninetyDaysAgo).length;

        const monthlyGrowthRate = connections.length > 0 ? (last30Days / connections.length) * 100 : 0;
        const growthVelocity = last90Days > 0 ? (last30Days / (last90Days / 3)) : 0; // Acceleration factor

        return {
            networkGrowth: {
                value: last30Days,
                change: this.calculatePercentageChange(last30Days, previous30Days),
                trend: this.getTrend(last30Days, previous30Days)
            },
            monthlyGrowthRate: {
                value: monthlyGrowthRate,
                change: 0, // Would need more historical data
                trend: monthlyGrowthRate > 2 ? 'positive' : monthlyGrowthRate < 1 ? 'negative' : 'neutral'
            },
            growthVelocity: {
                value: growthVelocity,
                change: 0,
                trend: growthVelocity > 1.2 ? 'positive' : growthVelocity < 0.8 ? 'negative' : 'neutral'
            }
        };
    }

    /**
     * Calculate network metrics
     */
    calculateNetworkMetrics(data) {
        const connections = data.connections?.processed || [];
        
        if (connections.length === 0) {
            return {
                networkDiversity: { value: 0, industries: 0, companies: 0 },
                topIndustries: [],
                topCompanies: [],
                networkStrength: { value: 0, change: 0, trend: 'neutral' }
            };
        }

        const industryGroups = this.groupBy(connections, 'industry');
        const companyGroups = this.groupBy(connections, 'company');

        const topIndustries = Object.entries(industryGroups)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([name, count]) => ({ name, count, percentage: (count / connections.length) * 100 }));

        const topCompanies = Object.entries(companyGroups)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 5)
            .map(([name, count]) => ({ name, count, percentage: (count / connections.length) * 100 }));

        // Network strength based on diversity and distribution
        const industryCount = Object.keys(industryGroups).length;
        const companyCount = Object.keys(companyGroups).length;
        const diversityScore = (industryCount * 0.6) + (companyCount * 0.4);
        const distributionScore = this.calculateDistributionScore(industryGroups);
        const networkStrength = (diversityScore + distributionScore) / 2;

        return {
            networkDiversity: {
                value: diversityScore,
                industries: industryCount,
                companies: companyCount
            },
            topIndustries,
            topCompanies,
            networkStrength: {
                value: networkStrength,
                change: 0, // Would need historical data
                trend: networkStrength > 50 ? 'positive' : networkStrength < 25 ? 'negative' : 'neutral'
            }
        };
    }

    /**
     * Calculate content metrics
     */
    calculateContentMetrics(data) {
        const posts = data.posts?.processed || [];
        
        if (posts.length === 0) {
            return {
                avgWordCount: { value: 0, change: 0, trend: 'neutral' },
                hashtagUsage: { value: 0, change: 0, trend: 'neutral' },
                contentConsistency: { value: 0, change: 0, trend: 'neutral' },
                topHashtags: []
            };
        }

        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const previousThirtyDays = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        const currentPosts = posts.filter(p => p.date && p.date >= thirtyDaysAgo);
        const previousPosts = posts.filter(p => 
            p.date && p.date >= previousThirtyDays && p.date < thirtyDaysAgo
        );

        const currentAvgWordCount = currentPosts.length > 0 ? 
            currentPosts.reduce((sum, p) => sum + p.wordCount, 0) / currentPosts.length : 0;
        const previousAvgWordCount = previousPosts.length > 0 ? 
            previousPosts.reduce((sum, p) => sum + p.wordCount, 0) / previousPosts.length : 0;

        const currentHashtagUsage = currentPosts.length > 0 ? 
            currentPosts.reduce((sum, p) => sum + p.hashtags.length, 0) / currentPosts.length : 0;
        const previousHashtagUsage = previousPosts.length > 0 ? 
            previousPosts.reduce((sum, p) => sum + p.hashtags.length, 0) / previousPosts.length : 0;

        // Content consistency based on posting frequency
        const consistency = this.calculateContentConsistency(posts);

        // Top hashtags
        const allHashtags = posts.flatMap(p => p.hashtags);
        const hashtagGroups = this.groupBy(allHashtags, tag => tag);
        const topHashtags = Object.entries(hashtagGroups)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([name, count]) => ({ name, count }));

        return {
            avgWordCount: {
                value: currentAvgWordCount,
                change: this.calculatePercentageChange(currentAvgWordCount, previousAvgWordCount),
                trend: this.getTrend(currentAvgWordCount, previousAvgWordCount)
            },
            hashtagUsage: {
                value: currentHashtagUsage,
                change: this.calculatePercentageChange(currentHashtagUsage, previousHashtagUsage),
                trend: this.getTrend(currentHashtagUsage, previousHashtagUsage)
            },
            contentConsistency: {
                value: consistency,
                change: 0, // Would need historical data
                trend: consistency > 0.7 ? 'positive' : consistency < 0.3 ? 'negative' : 'neutral'
            },
            topHashtags
        };
    }

    /**
     * Calculate trend metrics for charts
     */
    calculateTrendMetrics(data) {
        const connections = data.connections?.processed || [];
        const posts = data.posts?.processed || [];
        const reactions = data.reactions?.processed || [];

        return {
            connectionsTrend: this.calculateMonthlyTrend(connections, 'connectedOn', 12),
            postsTrend: this.calculateMonthlyTrend(posts, 'date', 12),
            reactionsTrend: this.calculateMonthlyTrend(reactions, 'date', 12),
            engagementTrend: this.calculateEngagementTrend(posts, 12)
        };
    }

    // Helper methods
    calculatePercentageChange(current, previous) {
        if (previous === 0) return current > 0 ? 100 : 0;
        return ((current - previous) / previous) * 100;
    }

    getTrend(current, previous) {
        if (current > previous) return 'positive';
        if (current < previous) return 'negative';
        return 'neutral';
    }

    groupBy(array, keyFn) {
        return array.reduce((groups, item) => {
            const key = typeof keyFn === 'function' ? keyFn(item) : item[keyFn];
            if (!key) return groups;
            groups[key] = (groups[key] || 0) + 1;
            return groups;
        }, {});
    }

    calculateDistributionScore(groups) {
        const values = Object.values(groups);
        const total = values.reduce((sum, val) => sum + val, 0);
        const mean = total / values.length;
        const variance = values.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / values.length;
        const standardDeviation = Math.sqrt(variance);
        
        // Lower standard deviation means more even distribution (better score)
        return Math.max(0, 100 - (standardDeviation / mean) * 100);
    }

    calculateContentConsistency(posts) {
        if (posts.length < 2) return 0;
        
        const sortedPosts = posts.filter(p => p.date).sort((a, b) => a.date - b.date);
        if (sortedPosts.length < 2) return 0;
        
        const intervals = [];
        for (let i = 1; i < sortedPosts.length; i++) {
            const daysDiff = (sortedPosts[i].date - sortedPosts[i-1].date) / (1000 * 60 * 60 * 24);
            intervals.push(daysDiff);
        }
        
        const avgInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length;
        const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - avgInterval, 2), 0) / intervals.length;
        
        // Consistency score: lower variance = higher consistency
        return variance > 0 ? Math.max(0, 1 - (Math.sqrt(variance) / avgInterval)) : 1;
    }

    calculateMonthlyTrend(array, dateKey, months) {
        const now = new Date();
        const trend = [];
        
        for (let i = months - 1; i >= 0; i--) {
            const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
            
            const count = array.filter(item => {
                const date = item[dateKey];
                return date && date >= monthStart && date <= monthEnd;
            }).length;
            
            trend.push({
                month: monthStart.toISOString().substring(0, 7), // YYYY-MM format
                count,
                label: monthStart.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
            });
        }
        
        return trend;
    }

    calculateEngagementTrend(posts, months) {
        const now = new Date();
        const trend = [];
        
        for (let i = months - 1; i >= 0; i--) {
            const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1);
            const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0);
            
            const monthPosts = posts.filter(post => {
                const date = post.date;
                return date && date >= monthStart && date <= monthEnd;
            });
            
            const avgEngagement = monthPosts.length > 0 ? 
                monthPosts.reduce((sum, p) => sum + p.engagementScore, 0) / monthPosts.length : 0;
            
            trend.push({
                month: monthStart.toISOString().substring(0, 7),
                engagement: avgEngagement,
                posts: monthPosts.length,
                label: monthStart.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
            });
        }
        
        return trend;
    }

    // Cache management
    getFromCache(key) {
        const cached = this.cache.get(key);
        if (cached && Date.now() - cached.timestamp < this.cacheTimeout) {
            return cached.data;
        }
        return null;
    }

    setCache(key, data) {
        this.cache.set(key, {
            data,
            timestamp: Date.now()
        });
    }

    clearCache() {
        this.cache.clear();
    }
}

// Create global instance
const metricsCalculator = new MetricsCalculator();

// Make available globally
window.MetricsCalculator = MetricsCalculator;
window.metricsCalculator = metricsCalculator;
