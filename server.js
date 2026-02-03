const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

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

// Email transporter setup
const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: false, // true for 465, false for other ports
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

// Email templates
const getUserEmailTemplate = (email) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to DaShawn Management Systems Newsletter</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #2d8659;
        }
        .logo {
            color: #2d8659;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 2px;
        }
        .content {
            margin-bottom: 30px;
        }
        .welcome {
            font-size: 20px;
            color: #2d8659;
            margin-bottom: 20px;
            font-weight: 600;
        }
        .message {
            color: #555;
            margin-bottom: 20px;
        }
        .features {
            background: linear-gradient(135deg, rgba(45, 134, 89, 0.1), rgba(0, 168, 232, 0.1));
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .feature-item {
            margin: 10px 0;
            color: #333;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 14px;
        }
        .unsubscribe {
            color: #999;
            font-size: 12px;
            margin-top: 20px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">DASHAWN MANAGEMENT SYSTEMS</div>
        </div>
        
        <div class="content">
            <div class="welcome">🎉 Congratulations! You've Successfully Subscribed!</div>
            
            <div class="message">
                Dear Subscriber,
            </div>
            
            <div class="message">
                Thank you for subscribing to the DaShawn Management Systems newsletter! We're excited to have you join our community of professionals dedicated to excellence in management systems.
            </div>
            
            <div class="features">
                <h3 style="color: #2d8659; margin-bottom: 15px;">What to expect:</h3>
                <div class="feature-item">✓ Weekly insights on management systems best practices</div>
                <div class="feature-item">✓ Latest updates on ISO standards and compliance</div>
                <div class="feature-item">✓ Expert tips on cybersecurity and technological fortification</div>
                <div class="feature-item">✓ Industry news and trends</div>
                <div class="feature-item">✓ Exclusive offers for our subscribers</div>
            </div>
            
            <div class="message">
                Our newsletter will help you stay ahead with valuable content designed to transform your organization through strategic integration and operational excellence.
            </div>
        </div>
        
        <div class="footer">
            <p>Best regards,<br>
            <strong>The DaShawn Management Systems Team</strong></p>
            
            <div class="unsubscribe">
                <p>You're receiving this email because you subscribed to our newsletter.</p>
                <p>Email: ${email}</p>
            </div>
        </div>
    </div>
</body>
</html>
`;

const getAdminEmailTemplate = (subscriberEmail, timestamp) => `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Newsletter Subscription</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .container {
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 2px solid #2d8659;
        }
        .logo {
            color: #2d8659;
            font-size: 24px;
            font-weight: bold;
            letter-spacing: 2px;
        }
        .alert {
            background: linear-gradient(135deg, #4CAF50, #2d8659);
            color: white;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            text-align: center;
        }
        .info-box {
            background: #f8f9fa;
            border-left: 4px solid #2d8659;
            padding: 15px;
            margin: 20px 0;
        }
        .subscriber-info {
            background: linear-gradient(135deg, rgba(45, 134, 89, 0.1), rgba(0, 168, 232, 0.1));
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <div class="logo">DASHAWN MANAGEMENT SYSTEMS</div>
        </div>
        
        <div class="alert">
            <h2>📧 New Newsletter Subscription!</h2>
            <p>You have a new subscriber to your newsletter</p>
        </div>
        
        <div class="subscriber-info">
            <h3 style="color: #2d8659; margin-bottom: 15px;">Subscriber Details:</h3>
            <p><strong>Email:</strong> ${subscriberEmail}</p>
            <p><strong>Subscription Date:</strong> ${timestamp}</p>
            <p><strong>Status:</strong> <span style="color: #4CAF50; font-weight: bold;">✓ Active</span></p>
        </div>
        
        <div class="info-box">
            <h4>Next Steps:</h4>
            <ul>
                <li>The subscriber has been added to your mailing list</li>
                <li>They will receive weekly newsletter updates</li>
                <li>You can manage subscriptions through your admin panel</li>
            </ul>
        </div>
        
        <div class="footer">
            <p>This is an automated notification from your DaShawn Management Systems website.</p>
            <p>Time: ${new Date().toLocaleString()}</p>
        </div>
    </div>
</body>
</html>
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

        // Send confirmation email to user
        const userMailOptions = {
            from: `"DaShawn Management Systems" <${process.env.EMAIL_FROM}>`,
            to: email,
            subject: '🎉 Welcome to DaShawn Management Systems Newsletter!',
            html: getUserEmailTemplate(email)
        };

        // Send notification email to admin
        const adminMailOptions = {
            from: `"DaShawn Management Systems" <${process.env.EMAIL_FROM}>`,
            to: process.env.ADMIN_EMAIL,
            subject: `📧 New Newsletter Subscription: ${email}`,
            html: getAdminEmailTemplate(email, timestamp)
        };

        // Send both emails
        await Promise.all([
            transporter.sendMail(userMailOptions),
            transporter.sendMail(adminMailOptions)
        ]);

        // Log subscription (you might want to save to database)
        console.log(`New newsletter subscription: ${email} at ${timestamp}`);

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
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📧 Email service configured`);
    console.log(`🌐 Website: http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    transporter.close();
    process.exit(0);
});
