/**
 * LinkedIn Analytics Pro - Data Processor
 * Processes and analyzes LinkedIn data for insights
 */

class DataProcessor {
    constructor() {
        this.processedData = null;
        this.analytics = null;
    }

    /**
     * Process all data types
     */
    process(rawData) {
        try {
            console.log('Processing LinkedIn data...');
            
            const processed = {
                connections: this.processConnections(rawData.connections || []),
                posts: this.processPosts(rawData.posts || []),
                reactions: this.processReactions(rawData.reactions || []),
                messages: this.processMessages(rawData.messages || []),
                profile: this.processProfile(rawData.profile),
                summary: {}
            };

            // Generate analytics
            processed.analytics = this.generateAnalytics(processed);
            
            // Generate summary
            processed.summary = this.generateSummary(processed);

            this.processedData = processed;
            console.log('Data processing complete');
            
            return processed;
        } catch (error) {
            console.error('Data processing error:', error);
            throw error;
        }
    }

    /**
     * Process connections data
     */
    processConnections(connections) {
        if (!connections || connections.length === 0) {
            return { raw: [], processed: [], analytics: {} };
        }

        const processed = connections.map(conn => ({
            firstName: conn['First Name'] || '',
            lastName: conn['Last Name'] || '',
            fullName: `${conn['First Name'] || ''} ${conn['Last Name'] || ''}`.trim(),
            email: conn['Email Address'] || '',
            company: conn['Company'] || '',
            position: conn['Position'] || '',
            location: conn['Location'] || '',
            connectedOn: this.parseDate(conn['Connected On']),
            industry: this.inferIndustry(conn['Company'], conn['Position'])
        })).filter(conn => conn.fullName); // Remove empty entries

        // Analytics
        const analytics = {
            total: processed.length,
            byCompany: this.groupBy(processed, 'company'),
            byIndustry: this.groupBy(processed, 'industry'),
            byMonth: this.groupByMonth(processed, 'connectedOn'),
            growth: this.calculateGrowth(processed, 'connectedOn'),
            topCompanies: this.getTopItems(processed, 'company', 10),
            topIndustries: this.getTopItems(processed, 'industry', 10)
        };

        return { raw: connections, processed, analytics };
    }

    /**
     * Process posts data
     */
    processPosts(posts) {
        if (!posts || posts.length === 0) {
            return { raw: [], processed: [], analytics: {} };
        }

        const processed = posts.map(post => ({
            date: this.parseDate(post['Date']),
            content: post['Content'] || '',
            link: post['Link'] || '',
            type: post['Type'] || 'text',
            wordCount: this.countWords(post['Content'] || ''),
            hashtags: this.extractHashtags(post['Content'] || ''),
            mentions: this.extractMentions(post['Content'] || ''),
            sentiment: this.analyzeSentiment(post['Content'] || ''),
            engagementScore: this.calculateEngagementScore(post)
        }));

        // Analytics
        const analytics = {
            total: processed.length,
            byType: this.groupBy(processed, 'type'),
            byMonth: this.groupByMonth(processed, 'date'),
            avgWordCount: this.average(processed.map(p => p.wordCount)),
            totalHashtags: processed.reduce((sum, p) => sum + p.hashtags.length, 0),
            topHashtags: this.getTopHashtags(processed),
            sentimentDistribution: this.groupBy(processed, 'sentiment'),
            avgEngagement: this.average(processed.map(p => p.engagementScore))
        };

        return { raw: posts, processed, analytics };
    }

    /**
     * Process reactions data
     */
    processReactions(reactions) {
        if (!reactions || reactions.length === 0) {
            return { raw: [], processed: [], analytics: {} };
        }

        const processed = reactions.map(reaction => ({
            date: this.parseDate(reaction['Date']),
            type: reaction['Type'] || 'like',
            link: reaction['Link'] || '',
            platform: this.extractPlatform(reaction['Link'] || '')
        }));

        // Analytics
        const analytics = {
            total: processed.length,
            byType: this.groupBy(processed, 'type'),
            byMonth: this.groupByMonth(processed, 'date'),
            byPlatform: this.groupBy(processed, 'platform'),
            mostUsedReaction: this.getMostFrequent(processed, 'type')
        };

        return { raw: reactions, processed, analytics };
    }

    /**
     * Process messages data
     */
    processMessages(messages) {
        if (!messages || messages.length === 0) {
            return { raw: [], processed: [], analytics: {} };
        }

        const processed = messages.map(msg => ({
            date: this.parseDate(msg['Date']),
            from: msg['From'] || '',
            to: msg['To'] || '',
            subject: msg['Subject'] || '',
            content: msg['Content'] || '',
            isFromMe: msg['From'] === 'Me',
            wordCount: this.countWords(msg['Content'] || ''),
            sentiment: this.analyzeSentiment(msg['Content'] || '')
        }));

        // Analytics
        const analytics = {
            total: processed.length,
            sent: processed.filter(m => m.isFromMe).length,
            received: processed.filter(m => !m.isFromMe).length,
            byMonth: this.groupByMonth(processed, 'date'),
            avgWordCount: this.average(processed.map(m => m.wordCount)),
            sentimentDistribution: this.groupBy(processed, 'sentiment'),
            topContacts: this.getTopContacts(processed)
        };

        return { raw: messages, processed, analytics };
    }

    /**
     * Process profile data
     */
    processProfile(profile) {
        if (!profile) {
            return { raw: null, processed: null, analytics: {} };
        }

        const processed = {
            firstName: profile['First Name'] || '',
            lastName: profile['Last Name'] || '',
            fullName: `${profile['First Name'] || ''} ${profile['Last Name'] || ''}`.trim(),
            headline: profile['Headline'] || '',
            summary: profile['Summary'] || '',
            industry: profile['Industry'] || '',
            location: profile['Location'] || '',
            skills: this.extractSkills(profile['Headline'] || '', profile['Summary'] || '')
        };

        const analytics = {
            headlineLength: processed.headline.length,
            summaryLength: processed.summary.length,
            skillsCount: processed.skills.length,
            completeness: this.calculateProfileCompleteness(processed)
        };

        return { raw: profile, processed, analytics };
    }

    /**
     * Generate overall analytics
     */
    generateAnalytics(data) {
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const ninetyDaysAgo = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000);

        return {
            overview: {
                totalConnections: data.connections.analytics.total || 0,
                totalPosts: data.posts.analytics.total || 0,
                totalReactions: data.reactions.analytics.total || 0,
                totalMessages: data.messages.analytics.total || 0
            },
            engagement: {
                avgPostEngagement: data.posts.analytics.avgEngagement || 0,
                reactionRate: this.calculateReactionRate(data),
                messageResponseRate: this.calculateMessageResponseRate(data)
            },
            growth: {
                connectionGrowth30d: this.calculatePeriodGrowth(data.connections.processed, 'connectedOn', thirtyDaysAgo),
                connectionGrowth90d: this.calculatePeriodGrowth(data.connections.processed, 'connectedOn', ninetyDaysAgo),
                postFrequency30d: this.calculatePeriodCount(data.posts.processed, 'date', thirtyDaysAgo),
                postFrequency90d: this.calculatePeriodCount(data.posts.processed, 'date', ninetyDaysAgo)
            },
            insights: {
                topIndustries: data.connections.analytics.topIndustries || [],
                topCompanies: data.connections.analytics.topCompanies || [],
                topHashtags: data.posts.analytics.topHashtags || [],
                networkDiversity: this.calculateNetworkDiversity(data.connections.processed),
                contentConsistency: this.calculateContentConsistency(data.posts.processed)
            }
        };
    }

    /**
     * Generate summary statistics
     */
    generateSummary(data) {
        return {
            totalNetworkSize: data.connections.analytics.total || 0,
            contentCreated: data.posts.analytics.total || 0,
            engagementGiven: data.reactions.analytics.total || 0,
            conversationsStarted: data.messages.analytics.sent || 0,
            networkGrowthRate: this.calculateGrowthRate(data.connections.processed, 'connectedOn'),
            contentEngagementRate: data.posts.analytics.avgEngagement || 0,
            industryDiversity: Object.keys(data.connections.analytics.byIndustry || {}).length,
            lastActivityDate: this.getLastActivityDate(data)
        };
    }

    // Helper methods
    parseDate(dateString) {
        if (!dateString) return null;
        const date = new Date(dateString);
        return isNaN(date.getTime()) ? null : date;
    }

    groupBy(array, key) {
        return array.reduce((groups, item) => {
            const group = item[key] || 'Unknown';
            groups[group] = (groups[group] || 0) + 1;
            return groups;
        }, {});
    }

    groupByMonth(array, dateKey) {
        return array.reduce((groups, item) => {
            const date = item[dateKey];
            if (!date) return groups;
            
            const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
            groups[monthKey] = (groups[monthKey] || 0) + 1;
            return groups;
        }, {});
    }

    getTopItems(array, key, limit = 10) {
        const grouped = this.groupBy(array, key);
        return Object.entries(grouped)
            .sort(([,a], [,b]) => b - a)
            .slice(0, limit)
            .map(([name, count]) => ({ name, count }));
    }

    countWords(text) {
        if (!text) return 0;
        return text.trim().split(/\s+/).filter(word => word.length > 0).length;
    }

    extractHashtags(text) {
        if (!text) return [];
        const matches = text.match(/#[\w]+/g);
        return matches ? matches.map(tag => tag.substring(1)) : [];
    }

    extractMentions(text) {
        if (!text) return [];
        const matches = text.match(/@[\w]+/g);
        return matches ? matches.map(mention => mention.substring(1)) : [];
    }

    analyzeSentiment(text) {
        if (!text) return 'neutral';
        
        const positiveWords = ['great', 'excellent', 'amazing', 'fantastic', 'wonderful', 'awesome', 'love', 'excited', 'happy', 'thrilled'];
        const negativeWords = ['bad', 'terrible', 'awful', 'horrible', 'hate', 'disappointed', 'frustrated', 'angry', 'sad'];
        
        const words = text.toLowerCase().split(/\s+/);
        const positiveCount = words.filter(word => positiveWords.includes(word)).length;
        const negativeCount = words.filter(word => negativeWords.includes(word)).length;
        
        if (positiveCount > negativeCount) return 'positive';
        if (negativeCount > positiveCount) return 'negative';
        return 'neutral';
    }

    calculateEngagementScore(post) {
        // Simple engagement score based on content characteristics
        let score = 0;
        const content = post['Content'] || '';
        
        // Length factor
        const wordCount = this.countWords(content);
        if (wordCount >= 50 && wordCount <= 200) score += 0.3;
        
        // Hashtag factor
        const hashtags = this.extractHashtags(content);
        if (hashtags.length >= 1 && hashtags.length <= 5) score += 0.2;
        
        // Question factor
        if (content.includes('?')) score += 0.2;
        
        // Call to action factor
        const ctaWords = ['share', 'comment', 'like', 'follow', 'connect', 'thoughts'];
        if (ctaWords.some(word => content.toLowerCase().includes(word))) score += 0.3;
        
        return Math.min(score, 1.0);
    }

    average(numbers) {
        if (!numbers || numbers.length === 0) return 0;
        return numbers.reduce((sum, num) => sum + num, 0) / numbers.length;
    }

    inferIndustry(company, position) {
        if (!company && !position) return 'Unknown';
        
        const text = `${company} ${position}`.toLowerCase();
        
        if (text.includes('tech') || text.includes('software') || text.includes('engineer')) return 'Technology';
        if (text.includes('finance') || text.includes('bank') || text.includes('investment')) return 'Financial Services';
        if (text.includes('health') || text.includes('medical') || text.includes('pharma')) return 'Healthcare';
        if (text.includes('education') || text.includes('university') || text.includes('school')) return 'Education';
        if (text.includes('consulting') || text.includes('consultant')) return 'Consulting';
        if (text.includes('marketing') || text.includes('advertising')) return 'Marketing';
        if (text.includes('retail') || text.includes('commerce')) return 'Retail';
        
        return 'Other';
    }

    extractPlatform(url) {
        if (!url) return 'Unknown';
        if (url.includes('linkedin.com')) return 'LinkedIn';
        if (url.includes('twitter.com')) return 'Twitter';
        if (url.includes('facebook.com')) return 'Facebook';
        return 'Other';
    }

    getMostFrequent(array, key) {
        const grouped = this.groupBy(array, key);
        const entries = Object.entries(grouped);
        if (entries.length === 0) return null;
        
        return entries.reduce((max, current) => 
            current[1] > max[1] ? current : max
        )[0];
    }

    getTopHashtags(posts) {
        const allHashtags = posts.flatMap(post => post.hashtags);
        const grouped = allHashtags.reduce((groups, hashtag) => {
            groups[hashtag] = (groups[hashtag] || 0) + 1;
            return groups;
        }, {});
        
        return Object.entries(grouped)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([name, count]) => ({ name, count }));
    }

    getTopContacts(messages) {
        const contacts = {};
        messages.forEach(msg => {
            const contact = msg.isFromMe ? msg.to : msg.from;
            if (contact && contact !== 'Me') {
                contacts[contact] = (contacts[contact] || 0) + 1;
            }
        });
        
        return Object.entries(contacts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([name, count]) => ({ name, count }));
    }

    extractSkills(headline, summary) {
        const text = `${headline} ${summary}`.toLowerCase();
        const commonSkills = [
            'javascript', 'python', 'java', 'react', 'node.js', 'aws', 'docker', 'kubernetes',
            'machine learning', 'data science', 'product management', 'leadership', 'agile',
            'scrum', 'sql', 'mongodb', 'git', 'ci/cd', 'devops', 'cloud', 'ai', 'blockchain'
        ];
        
        return commonSkills.filter(skill => text.includes(skill));
    }

    calculateProfileCompleteness(profile) {
        const fields = ['firstName', 'lastName', 'headline', 'summary', 'industry', 'location'];
        const completed = fields.filter(field => profile[field] && profile[field].trim()).length;
        return completed / fields.length;
    }

    calculateGrowth(array, dateKey) {
        const sorted = array.filter(item => item[dateKey]).sort((a, b) => a[dateKey] - b[dateKey]);
        if (sorted.length < 2) return 0;
        
        const first = sorted[0][dateKey];
        const last = sorted[sorted.length - 1][dateKey];
        const daysDiff = (last - first) / (1000 * 60 * 60 * 24);
        
        return daysDiff > 0 ? (sorted.length / daysDiff) * 30 : 0; // Growth per month
    }

    calculateReactionRate(data) {
        const posts = data.posts.analytics.total || 0;
        const reactions = data.reactions.analytics.total || 0;
        return posts > 0 ? reactions / posts : 0;
    }

    calculateMessageResponseRate(data) {
        const sent = data.messages.analytics.sent || 0;
        const received = data.messages.analytics.received || 0;
        return sent > 0 ? received / sent : 0;
    }

    calculatePeriodGrowth(array, dateKey, startDate) {
        return array.filter(item => item[dateKey] && item[dateKey] >= startDate).length;
    }

    calculatePeriodCount(array, dateKey, startDate) {
        return array.filter(item => item[dateKey] && item[dateKey] >= startDate).length;
    }

    calculateNetworkDiversity(connections) {
        const industries = Object.keys(this.groupBy(connections, 'industry')).length;
        const companies = Object.keys(this.groupBy(connections, 'company')).length;
        return { industries, companies };
    }

    calculateContentConsistency(posts) {
        if (posts.length < 2) return 0;
        
        const sortedPosts = posts.filter(p => p.date).sort((a, b) => a.date - b.date);
        const intervals = [];
        
        for (let i = 1; i < sortedPosts.length; i++) {
            const daysDiff = (sortedPosts[i].date - sortedPosts[i-1].date) / (1000 * 60 * 60 * 24);
            intervals.push(daysDiff);
        }
        
        const avgInterval = this.average(intervals);
        const variance = this.average(intervals.map(interval => Math.pow(interval - avgInterval, 2)));
        
        return variance > 0 ? 1 / (1 + Math.sqrt(variance)) : 1;
    }

    calculateGrowthRate(array, dateKey) {
        const growth = this.calculateGrowth(array, dateKey);
        const total = array.length;
        return total > 0 ? (growth / total) * 100 : 0;
    }

    getLastActivityDate(data) {
        const dates = [];
        
        if (data.posts.processed.length > 0) {
            const lastPost = Math.max(...data.posts.processed.map(p => p.date?.getTime() || 0));
            if (lastPost > 0) dates.push(new Date(lastPost));
        }
        
        if (data.messages.processed.length > 0) {
            const lastMessage = Math.max(...data.messages.processed.map(m => m.date?.getTime() || 0));
            if (lastMessage > 0) dates.push(new Date(lastMessage));
        }
        
        if (data.reactions.processed.length > 0) {
            const lastReaction = Math.max(...data.reactions.processed.map(r => r.date?.getTime() || 0));
            if (lastReaction > 0) dates.push(new Date(lastReaction));
        }
        
        return dates.length > 0 ? new Date(Math.max(...dates.map(d => d.getTime()))) : null;
    }
}

// Create global instance
const dataProcessor = new DataProcessor();

// Make available globally
window.DataProcessor = DataProcessor;
window.dataProcessor = dataProcessor;
