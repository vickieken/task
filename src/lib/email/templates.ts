interface FollowUpEmailProps {
    firstName: string;
    subject: string;
    content: string;
    unsubscribeUrl: string;
}

export function generateFollowUpEmail({
    firstName,
    subject,
    content,
    unsubscribeUrl,
}: FollowUpEmailProps): string {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${subject}</title>
  <style>
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      background-color: #f5f5f5;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
    .header {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      padding: 40px 30px;
      text-align: center;
    }
    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      padding: 40px 30px;
    }
    .greeting {
      font-size: 18px;
      color: #1f2937;
      margin-bottom: 20px;
    }
    .message {
      font-size: 16px;
      color: #4b5563;
    }
    .footer {
      background-color: #f9fafb;
      padding: 30px;
      text-align: center;
      border-top: 1px solid #e5e7eb;
    }
    .footer p {
      font-size: 12px;
      color: #6b7280;
      margin: 0 0 10px 0;
    }
    .unsubscribe {
      color: #6b7280;
      text-decoration: underline;
    }
    .unsubscribe:hover {
      color: #374151;
    }
  </style>
</head>
<body>
  <div style="padding: 20px;">
    <div class="container">
      <div class="header">
        <h1>Fellowship Update</h1>
      </div>
      <div class="content">
        <p class="greeting">Hi ${firstName},</p>
        <div class="message">
          ${content}
        </div>
      </div>
      <div class="footer">
        <p>You received this email because you're a member of our fellowship.</p>
        <p>
          <a href="${unsubscribeUrl}" class="unsubscribe">Unsubscribe from these emails</a>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}

export function generateWelcomeEmail(firstName: string): string {
    return generateFollowUpEmail({
        firstName,
        subject: 'Welcome to the Fellowship!',
        content: `
      <p>We're thrilled to have you join our fellowship community!</p>
      <p>As a member, you'll receive updates about:</p>
      <ul>
        <li>Upcoming events and meetings</li>
        <li>Resources and materials</li>
        <li>Community announcements</li>
      </ul>
      <p>We look forward to connecting with you!</p>
    `,
        unsubscribeUrl: '#',
    });
}
