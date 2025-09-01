/**
 * Content Analyzer - AI-powered content analysis
 * Analyzes LinkedIn posts for engagement patterns, sentiment, and optimization opportunities
 */

class ContentAnalyzer {
    constructor() {
        this.sentimentKeywords = {
            positive: ['great', 'excellent', 'amazing', 'fantastic', 'wonderful', 'outstanding', 'brilliant', 'perfect', 'love', 'excited', 'thrilled', 'proud', 'success', 'achievement', 'growth', 'opportunity', 'innovation', 'breakthrough', 'milestone', 'celebrate'],
            negative: ['terrible', 'awful', 'horrible', 'disappointing', 'frustrated', 'angry', 'sad', 'worried', 'concerned', 'problem', 'issue', 'challenge', 'difficult', 'struggle', 'failure', 'mistake', 'error', 'crisis', 'decline', 'loss'],
            neutral: ['update', 'information', 'news', 'announcement', 'report', 'data', 'analysis', 'research', 'study', 'meeting', 'conference', 'event', 'discussion', 'review', 'summary', 'overview', 'details', 'facts', 'statistics', 'trends']
        };
        
        this.engagementTriggers = [
            'what do you think', 'share your thoughts', 'comment below', 'let me know',
            'agree or disagree', 'your opinion', 'thoughts?', 'experiences?',
            'how do you', 'what would you', 'have you ever', 'anyone else',
            'tag someone', 'share this', 'repost if', 'double tap'
        ];
        
        this.hashtagPatterns = /#[\w]+/g;
        this.mentionPatterns = /@[\w]+/g;
        this.urlPatterns = /https?:\/\/[^\s]+/g;
    }

    /**
     * Analyze a single post for various metrics
     */
    analyzePost(post) {
        const content = post.content || post.text || '';
        const metrics = post.metrics || {};
        
        return {
            id: post.id,
            content: content,
            publishedAt: post.publishedAt || post.date,
            sentiment: this.analyzeSentiment(content),
            engagement: this.analyzeEngagement(content, metrics),
            readability: this.analyzeReadability(content),
            hashtags: this.extractHashtags(content),
            mentions: this.extractMentions(content),
            urls: this.extractUrls(content),
            wordCount: this.getWordCount(content),
            characterCount: content.length,
            hasCallToAction: this.hasCallToAction(content),
            timeAnalysis: this.analyzePostTime(post.publishedAt || post.date),
            contentType: this.classifyContentType(content),
            score: 0 // Will be calculated
        };
    }

    /**
     * Analyze sentiment of content
     */
    analyzeSentiment(content) {
        const words = content.toLowerCase().split(/\s+/);
        let positiveScore = 0;
        let negativeScore = 0;
        let neutralScore = 0;

        words.forEach(word => {
            if (this.sentimentKeywords.positive.some(keyword => word.includes(keyword))) {
                positiveScore++;
            } else if (this.sentimentKeywords.negative.some(keyword => word.includes(keyword))) {
                negativeScore++;
            } else if (this.sentimentKeywords.neutral.some(keyword => word.includes(keyword))) {
                neutralScore++;
            }
        });

        const total = positiveScore + negativeScore + neutralScore;
        if (total === 0) return { type: 'neutral', score: 0, confidence: 0 };

        const sentiment = positiveScore > negativeScore ? 'positive' : 
                         negativeScore > positiveScore ? 'negative' : 'neutral';
        
        const score = sentiment === 'positive' ? positiveScore / total :
                     sentiment === 'negative' ? -negativeScore / total : 0;

        return {
            type: sentiment,
            score: score,
            confidence: Math.min(total / words.length * 10, 1),
            breakdown: { positive: positiveScore, negative: negativeScore, neutral: neutralScore }
        };
    }

    /**
     * Analyze engagement potential
     */
    analyzeEngagement(content, metrics = {}) {
        const lowerContent = content.toLowerCase();
        let engagementScore = 0;
        const factors = [];

        // Check for engagement triggers
        this.engagementTriggers.forEach(trigger => {
            if (lowerContent.includes(trigger)) {
                engagementScore += 10;
                factors.push(`Contains engagement trigger: "${trigger}"`);
            }
        });

        // Question marks indicate questions
        const questionCount = (content.match(/\?/g) || []).length;
        if (questionCount > 0) {
            engagementScore += questionCount * 5;
            factors.push(`Contains ${questionCount} question(s)`);
        }

        // Hashtags can increase discoverability
        const hashtagCount = (content.match(this.hashtagPatterns) || []).length;
        if (hashtagCount > 0 && hashtagCount <= 5) {
            engagementScore += hashtagCount * 3;
            factors.push(`Good hashtag usage (${hashtagCount})`);
        } else if (hashtagCount > 5) {
            engagementScore -= 5;
            factors.push(`Too many hashtags (${hashtagCount})`);
        }

        // Mentions can increase engagement
        const mentionCount = (content.match(this.mentionPatterns) || []).length;
        if (mentionCount > 0) {
            engagementScore += mentionCount * 2;
            factors.push(`Contains ${mentionCount} mention(s)`);
        }

        // Optimal length
        const wordCount = this.getWordCount(content);
        if (wordCount >= 50 && wordCount <= 200) {
            engagementScore += 10;
            factors.push('Optimal length for engagement');
        } else if (wordCount < 20) {
            engagementScore -= 5;
            factors.push('Too short for meaningful engagement');
        } else if (wordCount > 300) {
            engagementScore -= 5;
            factors.push('May be too long for casual reading');
        }

        return {
            score: Math.max(0, Math.min(100, engagementScore)),
            factors: factors,
            actualMetrics: metrics
        };
    }

    /**
     * Analyze readability
     */
    analyzeReadability(content) {
        const sentences = content.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const words = content.split(/\s+/).filter(w => w.length > 0);
        const syllables = this.countSyllables(content);

        if (sentences.length === 0 || words.length === 0) {
            return { score: 0, level: 'unreadable', avgWordsPerSentence: 0, avgSyllablesPerWord: 0 };
        }

        const avgWordsPerSentence = words.length / sentences.length;
        const avgSyllablesPerWord = syllables / words.length;

        // Simplified Flesch Reading Ease approximation
        const fleschScore = 206.835 - (1.015 * avgWordsPerSentence) - (84.6 * avgSyllablesPerWord);
        
        let level;
        if (fleschScore >= 90) level = 'very easy';
        else if (fleschScore >= 80) level = 'easy';
        else if (fleschScore >= 70) level = 'fairly easy';
        else if (fleschScore >= 60) level = 'standard';
        else if (fleschScore >= 50) level = 'fairly difficult';
        else if (fleschScore >= 30) level = 'difficult';
        else level = 'very difficult';

        return {
            score: Math.max(0, Math.min(100, fleschScore)),
            level: level,
            avgWordsPerSentence: avgWordsPerSentence,
            avgSyllablesPerWord: avgSyllablesPerWord,
            sentenceCount: sentences.length,
            wordCount: words.length
        };
    }

    /**
     * Count syllables in text (approximation)
     */
    countSyllables(text) {
        const words = text.toLowerCase().split(/\s+/);
        let totalSyllables = 0;

        words.forEach(word => {
            word = word.replace(/[^a-z]/g, '');
            if (word.length === 0) return;

            let syllables = word.match(/[aeiouy]+/g);
            if (syllables) {
                totalSyllables += syllables.length;
            } else {
                totalSyllables += 1; // At least one syllable
            }

            // Adjust for silent e
            if (word.endsWith('e')) {
                totalSyllables -= 1;
            }

            // Minimum one syllable per word
            if (totalSyllables < 1) totalSyllables = 1;
        });

        return totalSyllables;
    }

    /**
     * Extract hashtags from content
     */
    extractHashtags(content) {
        const hashtags = content.match(this.hashtagPatterns) || [];
        return hashtags.map(tag => tag.substring(1).toLowerCase());
    }

    /**
     * Extract mentions from content
     */
    extractMentions(content) {
        const mentions = content.match(this.mentionPatterns) || [];
        return mentions.map(mention => mention.substring(1));
    }

    /**
     * Extract URLs from content
     */
    extractUrls(content) {
        return content.match(this.urlPatterns) || [];
    }

    /**
     * Get word count
     */
    getWordCount(content) {
        return content.split(/\s+/).filter(word => word.length > 0).length;
    }

    /**
     * Check if content has call to action
     */
    hasCallToAction(content) {
        const callToActionPhrases = [
            'click', 'visit', 'check out', 'learn more', 'read more', 'sign up',
            'register', 'download', 'subscribe', 'follow', 'share', 'comment',
            'like', 'repost', 'contact', 'reach out', 'get in touch', 'book',
            'schedule', 'apply', 'join', 'participate'
        ];

        const lowerContent = content.toLowerCase();
        return callToActionPhrases.some(phrase => lowerContent.includes(phrase));
    }

    /**
     * Analyze post timing
     */
    analyzePostTime(publishedAt) {
        if (!publishedAt) return null;

        const date = new Date(publishedAt);
        const hour = date.getHours();
        const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday

        let timeCategory;
        if (hour >= 6 && hour < 12) timeCategory = 'morning';
        else if (hour >= 12 && hour < 17) timeCategory = 'afternoon';
        else if (hour >= 17 && hour < 21) timeCategory = 'evening';
        else timeCategory = 'night';

        const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
        const isBusinessHours = !isWeekend && hour >= 9 && hour <= 17;

        return {
            hour: hour,
            dayOfWeek: dayOfWeek,
            timeCategory: timeCategory,
            isWeekend: isWeekend,
            isBusinessHours: isBusinessHours,
            dayName: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek]
        };
    }

    /**
     * Classify content type
     */
    classifyContentType(content) {
        const lowerContent = content.toLowerCase();
        
        if (lowerContent.includes('?') || this.engagementTriggers.some(trigger => lowerContent.includes(trigger))) {
            return 'question';
        } else if (lowerContent.includes('announcement') || lowerContent.includes('excited to share') || lowerContent.includes('pleased to announce')) {
            return 'announcement';
        } else if (lowerContent.includes('tip') || lowerContent.includes('advice') || lowerContent.includes('how to')) {
            return 'educational';
        } else if (lowerContent.includes('thank') || lowerContent.includes('grateful') || lowerContent.includes('appreciate')) {
            return 'gratitude';
        } else if (this.extractUrls(content).length > 0) {
            return 'link_share';
        } else {
            return 'general';
        }
    }

    /**
     * Batch analyze multiple posts
     */
    analyzePosts(posts) {
        if (!Array.isArray(posts) || posts.length === 0) {
            return { posts: [], summary: this.getEmptyAnalysisSummary() };
        }

        const analyzedPosts = posts.map(post => this.analyzePost(post));

        // Calculate overall scores for each post
        analyzedPosts.forEach(post => {
            post.score = this.calculateOverallScore(post);
        });

        const summary = this.generateAnalysisSummary(analyzedPosts);

        return {
            posts: analyzedPosts,
            summary: summary
        };
    }

    /**
     * Calculate overall score for a post
     */
    calculateOverallScore(analyzedPost) {
        let score = 0;

        // Sentiment score (0-25 points)
        if (analyzedPost.sentiment.type === 'positive') {
            score += 25 * analyzedPost.sentiment.confidence;
        } else if (analyzedPost.sentiment.type === 'neutral') {
            score += 15;
        } else {
            score += 5;
        }

        // Engagement score (0-35 points)
        score += (analyzedPost.engagement.score / 100) * 35;

        // Readability score (0-25 points)
        const readabilityPoints = analyzedPost.readability.score >= 60 ? 25 :
                                 analyzedPost.readability.score >= 30 ? 15 : 5;
        score += readabilityPoints;

        // Content optimization (0-15 points)
        let optimizationScore = 0;
        if (analyzedPost.hasCallToAction) optimizationScore += 5;
        if (analyzedPost.hashtags.length > 0 && analyzedPost.hashtags.length <= 5) optimizationScore += 5;
        if (analyzedPost.wordCount >= 50 && analyzedPost.wordCount <= 200) optimizationScore += 5;
        score += optimizationScore;

        return Math.round(score);
    }

    /**
     * Generate analysis summary
     */
    generateAnalysisSummary(analyzedPosts) {
        if (analyzedPosts.length === 0) {
            return this.getEmptyAnalysisSummary();
        }

        const totalPosts = analyzedPosts.length;
        const avgScore = analyzedPosts.reduce((sum, post) => sum + post.score, 0) / totalPosts;

        // Sentiment distribution
        const sentimentCounts = analyzedPosts.reduce((acc, post) => {
            acc[post.sentiment.type] = (acc[post.sentiment.type] || 0) + 1;
            return acc;
        }, {});

        // Content type distribution
        const contentTypeCounts = analyzedPosts.reduce((acc, post) => {
            acc[post.contentType] = (acc[post.contentType] || 0) + 1;
            return acc;
        }, {});

        // Top hashtags
        const allHashtags = analyzedPosts.flatMap(post => post.hashtags);
        const hashtagCounts = allHashtags.reduce((acc, tag) => {
            acc[tag] = (acc[tag] || 0) + 1;
            return acc;
        }, {});
        const topHashtags = Object.entries(hashtagCounts)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 10)
            .map(([tag, count]) => ({ tag, count }));

        // Performance insights
        const insights = this.generateInsights(analyzedPosts);

        return {
            totalPosts,
            avgScore: Math.round(avgScore),
            sentimentDistribution: sentimentCounts,
            contentTypeDistribution: contentTypeCounts,
            topHashtags,
            insights,
            avgWordCount: Math.round(analyzedPosts.reduce((sum, post) => sum + post.wordCount, 0) / totalPosts),
            postsWithCTA: analyzedPosts.filter(post => post.hasCallToAction).length,
            avgReadabilityScore: Math.round(analyzedPosts.reduce((sum, post) => sum + post.readability.score, 0) / totalPosts)
        };
    }

    /**
     * Generate actionable insights
     */
    generateInsights(analyzedPosts) {
        const insights = [];
        const totalPosts = analyzedPosts.length;

        // Sentiment insights
        const positivePosts = analyzedPosts.filter(post => post.sentiment.type === 'positive').length;
        const positivePercentage = (positivePosts / totalPosts) * 100;

        if (positivePercentage < 60) {
            insights.push({
                type: 'sentiment',
                priority: 'high',
                message: `Only ${Math.round(positivePercentage)}% of your posts have positive sentiment. Consider sharing more success stories and positive updates.`
            });
        }

        // Engagement insights
        const avgEngagementScore = analyzedPosts.reduce((sum, post) => sum + post.engagement.score, 0) / totalPosts;
        if (avgEngagementScore < 50) {
            insights.push({
                type: 'engagement',
                priority: 'high',
                message: 'Your posts have low engagement potential. Try asking more questions and including clear calls-to-action.'
            });
        }

        // Content length insights
        const avgWordCount = analyzedPosts.reduce((sum, post) => sum + post.wordCount, 0) / totalPosts;
        if (avgWordCount < 30) {
            insights.push({
                type: 'content',
                priority: 'medium',
                message: 'Your posts are quite short. Consider adding more context and value to increase engagement.'
            });
        } else if (avgWordCount > 250) {
            insights.push({
                type: 'content',
                priority: 'medium',
                message: 'Your posts are quite long. Consider breaking them into shorter, more digestible pieces.'
            });
        }

        // Hashtag insights
        const postsWithHashtags = analyzedPosts.filter(post => post.hashtags.length > 0).length;
        const hashtagPercentage = (postsWithHashtags / totalPosts) * 100;

        if (hashtagPercentage < 50) {
            insights.push({
                type: 'hashtags',
                priority: 'medium',
                message: `Only ${Math.round(hashtagPercentage)}% of your posts use hashtags. Adding relevant hashtags can increase discoverability.`
            });
        }

        // Call-to-action insights
        const postsWithCTA = analyzedPosts.filter(post => post.hasCallToAction).length;
        const ctaPercentage = (postsWithCTA / totalPosts) * 100;

        if (ctaPercentage < 30) {
            insights.push({
                type: 'cta',
                priority: 'medium',
                message: `Only ${Math.round(ctaPercentage)}% of your posts include calls-to-action. Adding CTAs can significantly boost engagement.`
            });
        }

        return insights;
    }

    /**
     * Get empty analysis summary
     */
    getEmptyAnalysisSummary() {
        return {
            totalPosts: 0,
            avgScore: 0,
            sentimentDistribution: {},
            contentTypeDistribution: {},
            topHashtags: [],
            insights: [],
            avgWordCount: 0,
            postsWithCTA: 0,
            avgReadabilityScore: 0
        };
    }
}

// Make ContentAnalyzer available globally
window.ContentAnalyzer = ContentAnalyzer;
