/**
 * LinkedIn Analytics Pro - Demo Data Generator
 * Generates realistic sample data for testing and demonstration
 */

class DemoDataGenerator {
    constructor() {
        this.companies = [
            'Microsoft', 'Google', 'Apple', 'Amazon', 'Meta', 'Tesla', 'Netflix', 'Adobe',
            'Salesforce', 'Oracle', 'IBM', 'Intel', 'NVIDIA', 'Cisco', 'VMware', 'Uber',
            'Airbnb', 'Spotify', 'Zoom', 'Slack', 'Dropbox', 'Twitter', 'LinkedIn', 'GitHub',
            'Atlassian', 'Shopify', 'Square', 'PayPal', 'Stripe', 'Twilio', 'MongoDB', 'Redis'
        ];

        this.positions = [
            'Software Engineer', 'Senior Software Engineer', 'Staff Software Engineer',
            'Engineering Manager', 'Senior Engineering Manager', 'Director of Engineering',
            'VP of Engineering', 'CTO', 'Product Manager', 'Senior Product Manager',
            'Director of Product', 'VP of Product', 'Data Scientist', 'Senior Data Scientist',
            'ML Engineer', 'DevOps Engineer', 'Site Reliability Engineer', 'Security Engineer',
            'Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Mobile Developer',
            'UX Designer', 'UI Designer', 'Product Designer', 'Design Manager',
            'Marketing Manager', 'Growth Manager', 'Sales Manager', 'Account Executive',
            'Customer Success Manager', 'Business Analyst', 'Consultant', 'Founder', 'CEO'
        ];

        this.industries = [
            'Technology', 'Software', 'Internet', 'Computer Software', 'Information Technology',
            'Financial Services', 'Consulting', 'Healthcare', 'Education', 'Media & Communications',
            'Retail', 'Manufacturing', 'Automotive', 'Real Estate', 'Non-profit', 'Government'
        ];

        this.locations = [
            'San Francisco, CA', 'New York, NY', 'Seattle, WA', 'Austin, TX', 'Boston, MA',
            'Los Angeles, CA', 'Chicago, IL', 'Denver, CO', 'Atlanta, GA', 'Miami, FL',
            'Toronto, ON', 'Vancouver, BC', 'London, UK', 'Berlin, Germany', 'Amsterdam, Netherlands',
            'Paris, France', 'Barcelona, Spain', 'Sydney, Australia', 'Singapore', 'Tokyo, Japan'
        ];

        this.firstNames = [
            'Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn',
            'Sarah', 'Emily', 'Jessica', 'Ashley', 'Amanda', 'Jennifer', 'Michelle', 'Lisa',
            'Michael', 'David', 'John', 'James', 'Robert', 'William', 'Christopher', 'Matthew',
            'Daniel', 'Andrew', 'Joshua', 'Ryan', 'Brian', 'Kevin', 'Jason', 'Mark'
        ];

        this.lastNames = [
            'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
            'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
            'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
            'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker'
        ];

        this.postTemplates = [
            "Excited to share that I've just completed {achievement}! Looking forward to applying these new skills in {field}.",
            "Great discussion at {event} today about {topic}. Key takeaway: {insight}.",
            "Thrilled to announce that our team at {company} has launched {product}! {description}",
            "Reflecting on {timeperiod} in {role}. Here are {number} lessons I've learned: {lessons}",
            "Just read an interesting article about {topic}. What are your thoughts on {question}?",
            "Congratulations to {person} on their new role at {company}! Well deserved.",
            "Looking for recommendations: What's the best {tool} for {usecase}?",
            "Attended an amazing {event} yesterday. The session on {topic} was particularly insightful.",
            "Proud of our team for achieving {milestone}! Here's what made the difference: {factors}",
            "Quick tip for {audience}: {advice}. This has saved me countless hours!"
        ];

        this.hashtags = [
            '#technology', '#innovation', '#leadership', '#career', '#growth', '#learning',
            '#ai', '#machinelearning', '#data', '#analytics', '#cloud', '#cybersecurity',
            '#startup', '#entrepreneurship', '#product', '#design', '#ux', '#development',
            '#marketing', '#sales', '#networking', '#professional', '#teamwork', '#success'
        ];
    }

    /**
     * Generate complete demo dataset
     */
    generate() {
        console.log('DemoData: Generating demo dataset...');
        const connections = this.generateConnections(500);
        const posts = this.generatePosts(50);
        const reactions = this.generateReactions(200);
        const messages = this.generateMessages(100);
        const profile = this.generateProfile();

        const dataset = {
            connections,
            posts,
            reactions,
            messages,
            profile,
            generatedAt: new Date().toISOString()
        };

        console.log('DemoData: Generated dataset:', {
            connections: connections.length,
            posts: posts.length,
            reactions: reactions.length,
            messages: messages.length,
            profile: profile ? 'Yes' : 'No'
        });

        return dataset;
    }

    /**
     * Generate connections data
     */
    generateConnections(count = 500) {
        const connections = [];
        const usedEmails = new Set();

        for (let i = 0; i < count; i++) {
            const firstName = this.randomChoice(this.firstNames);
            const lastName = this.randomChoice(this.lastNames);
            const company = this.randomChoice(this.companies);
            const position = this.randomChoice(this.positions);
            const location = this.randomChoice(this.locations);
            
            // Generate unique email
            let email = '';
            let attempts = 0;
            do {
                const domain = company.toLowerCase().replace(/\s+/g, '') + '.com';
                email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`;
                attempts++;
            } while (usedEmails.has(email) && attempts < 10);
            
            if (attempts < 10) {
                usedEmails.add(email);
            } else {
                email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`;
            }

            const connectedDate = this.randomDateInPast(365 * 3); // Within last 3 years

            connections.push({
                'First Name': firstName,
                'Last Name': lastName,
                'Email Address': email,
                'Company': company,
                'Position': position,
                'Location': location,
                'Connected On': this.formatDate(connectedDate)
            });
        }

        return connections;
    }

    /**
     * Generate posts data
     */
    generatePosts(count = 50) {
        const posts = [];

        for (let i = 0; i < count; i++) {
            const template = this.randomChoice(this.postTemplates);
            const content = this.fillTemplate(template);
            const date = this.randomDateInPast(365); // Within last year
            const type = this.randomChoice(['text', 'image', 'video', 'article', 'poll']);

            posts.push({
                'Date': this.formatDate(date),
                'Content': content,
                'Link': type === 'article' ? this.generateUrl() : '',
                'Type': type
            });
        }

        return posts.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    }

    /**
     * Generate reactions data
     */
    generateReactions(count = 200) {
        const reactions = [];
        const reactionTypes = ['like', 'celebrate', 'support', 'love', 'insightful', 'funny'];

        for (let i = 0; i < count; i++) {
            const date = this.randomDateInPast(365);
            const type = this.randomChoice(reactionTypes);
            const link = this.generateLinkedInPostUrl();

            reactions.push({
                'Date': this.formatDate(date),
                'Type': type,
                'Link': link
            });
        }

        return reactions.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    }

    /**
     * Generate messages data
     */
    generateMessages(count = 100) {
        const messages = [];
        const messageTemplates = [
            "Hi {name}, I came across your profile and was impressed by your work at {company}. Would love to connect!",
            "Thanks for connecting! I'd be interested in learning more about your experience with {topic}.",
            "Hi {name}, I saw your post about {topic}. Great insights! I'd love to discuss this further.",
            "Hello! I'm reaching out because I'm working on {project} and thought you might have some valuable insights.",
            "Hi {name}, I hope you're doing well. I wanted to follow up on our conversation about {topic}.",
            "Thanks for the connection! I noticed we both work in {industry}. Would love to exchange ideas sometime.",
            "Hi {name}, I'm organizing a {event} and thought you might be interested in participating.",
            "Hello! I came across your article on {topic} and found it very insightful. Thanks for sharing!",
            "Hi {name}, I see you're hiring for {position}. I'd love to learn more about the opportunity.",
            "Thanks for accepting my connection request! Looking forward to staying in touch."
        ];

        for (let i = 0; i < count; i++) {
            const date = this.randomDateInPast(180); // Within last 6 months
            const isFromMe = Math.random() > 0.5;
            const name = `${this.randomChoice(this.firstNames)} ${this.randomChoice(this.lastNames)}`;
            const template = this.randomChoice(messageTemplates);
            const content = this.fillMessageTemplate(template, name);

            messages.push({
                'Date': this.formatDate(date),
                'From': isFromMe ? 'Me' : name,
                'To': isFromMe ? name : 'Me',
                'Subject': this.generateSubject(),
                'Content': content
            });
        }

        return messages.sort((a, b) => new Date(b.Date) - new Date(a.Date));
    }

    /**
     * Generate profile data
     */
    generateProfile() {
        return {
            'First Name': 'Demo',
            'Last Name': 'User',
            'Headline': 'Senior Software Engineer | AI & Machine Learning Enthusiast',
            'Summary': 'Passionate software engineer with 8+ years of experience building scalable web applications and machine learning systems. Currently focused on developing AI-powered solutions that drive business growth and improve user experiences.',
            'Industry': 'Computer Software',
            'Location': 'San Francisco, CA'
        };
    }

    /**
     * Fill post template with random data
     */
    fillTemplate(template) {
        const replacements = {
            '{achievement}': this.randomChoice([
                'a machine learning certification', 'a cloud architecture course', 'a leadership workshop',
                'an advanced React course', 'a data science bootcamp', 'a cybersecurity certification'
            ]),
            '{field}': this.randomChoice([
                'artificial intelligence', 'cloud computing', 'data science', 'cybersecurity',
                'product management', 'user experience design', 'software architecture'
            ]),
            '{event}': this.randomChoice([
                'TechCrunch Disrupt', 'Google I/O', 'AWS re:Invent', 'Microsoft Build',
                'Apple WWDC', 'React Conf', 'KubeCon', 'DockerCon', 'PyCon', 'JSConf'
            ]),
            '{topic}': this.randomChoice([
                'artificial intelligence', 'remote work', 'team leadership', 'product strategy',
                'user experience', 'cloud migration', 'digital transformation', 'agile methodology'
            ]),
            '{insight}': this.randomChoice([
                'collaboration is key to innovation', 'data-driven decisions lead to better outcomes',
                'user feedback is invaluable', 'continuous learning is essential', 'diversity drives creativity'
            ]),
            '{company}': this.randomChoice(this.companies),
            '{product}': this.randomChoice([
                'our new mobile app', 'an AI-powered analytics platform', 'a cloud-native solution',
                'an innovative API', 'a machine learning model', 'a user-friendly dashboard'
            ]),
            '{description}': this.randomChoice([
                'Excited to see how it helps our users!', 'The team worked incredibly hard on this.',
                'This represents months of dedicated effort.', 'Looking forward to user feedback!'
            ])
        };

        let result = template;
        Object.entries(replacements).forEach(([key, value]) => {
            result = result.replace(key, value);
        });

        // Add hashtags
        const numHashtags = Math.floor(Math.random() * 3) + 1;
        const selectedHashtags = this.randomSample(this.hashtags, numHashtags);
        result += '\n\n' + selectedHashtags.join(' ');

        return result;
    }

    /**
     * Fill message template
     */
    fillMessageTemplate(template, name) {
        const replacements = {
            '{name}': name.split(' ')[0],
            '{company}': this.randomChoice(this.companies),
            '{topic}': this.randomChoice(['AI', 'cloud computing', 'product management', 'leadership']),
            '{project}': this.randomChoice(['a new startup', 'an open source project', 'a research initiative']),
            '{industry}': this.randomChoice(this.industries),
            '{event}': this.randomChoice(['webinar', 'conference', 'workshop', 'meetup']),
            '{position}': this.randomChoice(this.positions)
        };

        let result = template;
        Object.entries(replacements).forEach(([key, value]) => {
            result = result.replace(key, value);
        });

        return result;
    }

    /**
     * Generate message subject
     */
    generateSubject() {
        const subjects = [
            'Great to connect!',
            'Following up on our conversation',
            'Interested in your experience',
            'Quick question about your work',
            'Thanks for connecting',
            'Opportunity to collaborate',
            'Your insights on AI',
            'Coffee chat sometime?',
            'Exciting project opportunity',
            'Industry insights'
        ];
        return this.randomChoice(subjects);
    }

    /**
     * Generate LinkedIn post URL
     */
    generateLinkedInPostUrl() {
        const postId = Math.random().toString(36).substring(2, 15);
        return `https://www.linkedin.com/posts/activity-${postId}`;
    }

    /**
     * Generate random URL
     */
    generateUrl() {
        const domains = ['medium.com', 'techcrunch.com', 'wired.com', 'arstechnica.com', 'theverge.com'];
        const domain = this.randomChoice(domains);
        const path = Math.random().toString(36).substring(2, 15);
        return `https://${domain}/${path}`;
    }

    /**
     * Generate random date in the past
     */
    randomDateInPast(maxDaysAgo) {
        const now = new Date();
        const daysAgo = Math.floor(Math.random() * maxDaysAgo);
        const date = new Date(now.getTime() - (daysAgo * 24 * 60 * 60 * 1000));
        return date;
    }

    /**
     * Format date for CSV
     */
    formatDate(date) {
        return date.toISOString().split('T')[0];
    }

    /**
     * Get random choice from array
     */
    randomChoice(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    /**
     * Get random sample from array
     */
    randomSample(array, count) {
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    /**
     * Export data as CSV files
     */
    exportAsCSV() {
        const data = this.generate();
        const csvFiles = {};

        // Convert each data type to CSV
        Object.entries(data).forEach(([key, value]) => {
            if (Array.isArray(value) && value.length > 0) {
                csvFiles[`${key}.csv`] = this.arrayToCSV(value);
            } else if (key === 'profile' && value) {
                csvFiles[`${key}.csv`] = this.arrayToCSV([value]);
            }
        });

        return csvFiles;
    }

    /**
     * Convert array to CSV string
     */
    arrayToCSV(array) {
        if (!array || array.length === 0) return '';

        const headers = Object.keys(array[0]);
        const csvRows = [headers.join(',')];

        array.forEach(row => {
            const values = headers.map(header => {
                let value = row[header] || '';
                // Escape quotes and wrap in quotes if necessary
                if (typeof value === 'string' && (value.includes(',') || value.includes('\n') || value.includes('"'))) {
                    value = `"${value.replace(/"/g, '""')}"`;
                }
                return value;
            });
            csvRows.push(values.join(','));
        });

        return csvRows.join('\n');
    }
}

// Create global instance
const DemoData = new DemoDataGenerator();

// Create instance and make available globally
const demoDataGenerator = new DemoDataGenerator();
window.DemoData = demoDataGenerator;
window.DemoDataGenerator = DemoDataGenerator;
