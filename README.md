# DaShawn Management Systems - Newsletter Backend

A complete newsletter subscription system with email functionality for DaShawn Management Systems website.

## Features

- ✅ **Dual Email System**: Sends confirmation to user and notification to admin
- ✅ **Professional Email Templates**: Beautiful HTML email designs
- ✅ **Rate Limiting**: Prevents spam subscriptions (5 per 15 minutes)
- ✅ **Input Validation**: Server-side email validation
- ✅ **Error Handling**: Comprehensive error management
- ✅ **Responsive Design**: Mobile-friendly interface
- ✅ **Security**: CORS enabled and secure email handling

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Email Service

Create a `.env` file based on `.env.example`:

```bash
cp .env.example .env
```

Edit `.env` with your email configuration:

```env
# Email Configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM=info@dmsconsult.ng

# Admin Email
ADMIN_EMAIL=info@dmsconsult.ng

# Server Configuration
PORT=3000
NODE_ENV=development
```

### 3. Gmail Setup (if using Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Go to Google Account settings → Security
3. Enable "App passwords"
4. Generate a new app password for your application
5. Use this app password in the `EMAIL_PASS` field

### 4. Start the Server

For development:
```bash
npm run dev
```

For production:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### POST /api/subscribe
Subscribe to the newsletter

**Request:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Successfully subscribed! Check your email for confirmation."
}
```

### GET /api/health
Health check endpoint

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Email Templates

### User Email
- Subject: "🎉 Welcome to DaShawn Management Systems Newsletter!"
- Content: Welcome message with subscription confirmation
- Features list and what to expect

### Admin Email
- Subject: "📧 New Newsletter Subscription: user@example.com"
- Content: New subscriber notification
- Subscriber details and timestamp

## Security Features

- **Rate Limiting**: 5 requests per 15 minutes per IP
- **Input Validation**: Email format validation
- **CORS Protection**: Cross-origin request handling
- **Error Sanitization**: Safe error messages

## File Structure

```
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── .env.example          # Environment variables template
├── .env                  # Environment variables (create this)
├── index.html            # Frontend website
├── styles.css            # Website styles
├── script.js             # Frontend JavaScript
└── README.md             # This file
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `EMAIL_HOST` | SMTP server hostname | Yes |
| `EMAIL_PORT` | SMTP server port | Yes |
| `EMAIL_USER` | Email username | Yes |
| `EMAIL_PASS` | Email password/app password | Yes |
| `EMAIL_FROM` | From email address | Yes |
| `ADMIN_EMAIL` | Admin notification email | Yes |
| `PORT` | Server port | No (default: 3000) |
| `NODE_ENV` | Environment | No (default: development) |

## Testing

Test the newsletter subscription:

1. Start the server
2. Open `http://localhost:3000` in your browser
3. Scroll to the newsletter section
4. Enter a valid email address
5. Click "Subscribe"
6. Check both user and admin emails

## Deployment

### For Production:

1. Set `NODE_ENV=production` in your environment
2. Use a proper SMTP service (SendGrid, Mailgun, etc.)
3. Configure proper domain and SSL
4. Set up process manager (PM2 recommended)

### Example with PM2:

```bash
npm install -g pm2
pm2 start server.js --name "dashawn-newsletter"
pm2 startup
pm2 save
```

## Troubleshooting

### Common Issues:

1. **Email not sending**: Check SMTP credentials and app password
2. **Rate limiting**: Wait 15 minutes between test attempts
3. **CORS errors**: Ensure frontend is calling correct API endpoint
4. **Port already in use**: Change PORT in .env file

### Debug Mode:

Set `NODE_ENV=development` to see detailed error logs.

## Support

For support, contact:
- Email: info@dmsconsult.ng
- Phone: +2347046326309, +2348098874296

---

**DaShawn Management Systems** - Transforming Organizations through Strategic Integration
