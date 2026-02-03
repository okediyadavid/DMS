const express = require('express');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // limit each IP to 5 requests per windowMs
    message: 'Too many subscription attempts, please try again later.'
});

app.use('/api/subscribe', limiter);

// Demo email templates (console output instead of real emails)
const getUserEmailTemplate = (email) => `
=== USER EMAIL ===
To: ${email}
Subject: 🎉 Welcome to DaShawn Management Systems Newsletter!

Dear Subscriber,

Thank you for subscribing to the DaShawn Management Systems newsletter! 
We're excited to have you join our community of professionals dedicated 
to excellence in management systems.

What to expect:
✓ Weekly insights on management systems best practices
✓ Latest updates on ISO standards and compliance
✓ Expert tips on cybersecurity and technological fortification
✓ Industry news and trends
✓ Exclusive offers for our subscribers

Best regards,
The DaShawn Management Systems Team
================
`;

const getAdminEmailTemplate = (subscriberEmail, timestamp) => `
=== ADMIN EMAIL ===
To: info@dmsconsult.ng
Subject: 📧 New Newsletter Subscription: ${subscriberEmail}

📧 NEW NEWSLETTER SUBSCRIPTION!

Subscriber Details:
Email: ${subscriberEmail}
Subscription Date: ${timestamp}
Status: ✓ Active

Next Steps:
- The subscriber has been added to your mailing list
- They will receive weekly newsletter updates
- You can manage subscriptions through your admin panel

This is an automated notification from your DaShawn Management Systems website.
Time: ${new Date().toLocaleString()}
================
`;

// API Routes
app.post('/api/subscribe', async (req, res) => {
    try {
        const { email } = req.body;

        // Validate email
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        const timestamp = new Date().toLocaleString();

        // DEMO MODE: Output emails to console instead of sending
        console.log('='.repeat(50));
        console.log('NEW NEWSLETTER SUBSCRIPTION');
        console.log('='.repeat(50));
        console.log(getUserEmailTemplate(email));
        console.log(getAdminEmailTemplate(email, timestamp));
        console.log('='.repeat(50));

        // Log subscription
        console.log(`✅ New newsletter subscription: ${email} at ${timestamp}`);

        res.status(200).json({
            success: true,
            message: 'Successfully subscribed! Check your email for confirmation.'
        });

    } catch (error) {
        console.error('Newsletter subscription error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to subscribe. Please try again later.'
        });
    }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Demo server running on port ${PORT}`);
    console.log(`📧 Email service in DEMO mode (emails shown in console)`);
    console.log(`🌐 Website: http://localhost:${PORT}`);
    console.log(`📝 Newsletter subscriptions will be logged to console`);
});

console.log(`
╔══════════════════════════════════════════════════════════════╗
║                    DASHAWN MANAGEMENT SYSTEMS                ║
║                      DEMO SERVER MODE                        ║
╠══════════════════════════════════════════════════════════════╣
║ This is a demo version that logs emails to console instead  ║
║ of sending real emails. Perfect for testing the frontend!    ║
║                                                              ║
║ To use real emails:                                          ║
║ 1. Configure .env file with your email credentials           ║
║ 2. Run: npm start (instead of server-demo.js)               ║
╚══════════════════════════════════════════════════════════════╝
`);
