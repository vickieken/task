import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

interface SendEmailOptions {
    to: string | string[];
    subject: string;
    html: string;
    from?: string;
}

export async function sendEmail({ to, subject, html, from }: SendEmailOptions) {
    const fromAddress = from || 'Fellowship <onboarding@resend.dev>';

    try {
        const { data, error } = await resend.emails.send({
            from: fromAddress,
            to: Array.isArray(to) ? to : [to],
            subject,
            html,
        });

        if (error) {
            console.error('Email send error:', JSON.stringify(error, null, 2));
            return { success: false, error: JSON.stringify(error) };
        }

        return { success: true, data };
    } catch (error) {
        console.error('Email send exception:', error);
        return { success: false, error: 'Failed to send email' };
    }
}

export async function sendBulkEmails(
    recipients: { email: string; first_name: string }[],
    subject: string,
    contentTemplate: string
) {
    const results = {
        sent: 0,
        failed: 0,
        errors: [] as string[],
    };

    // Process emails in batches of 10 to avoid rate limits
    const batchSize = 10;

    for (let i = 0; i < recipients.length; i += batchSize) {
        const batch = recipients.slice(i, i + batchSize);

        const promises = batch.map(async (recipient) => {
            const personalizedContent = contentTemplate
                .replace(/{{first_name}}/g, recipient.first_name)
                .replace(/{{email}}/g, recipient.email);

            const unsubscribeUrl = `${process.env.NEXT_PUBLIC_APP_URL}/unsubscribe?email=${encodeURIComponent(recipient.email)}`;

            const htmlContent = `
        ${personalizedContent}
        <hr style="margin-top: 40px; border: none; border-top: 1px solid #e5e5e5;" />
        <p style="font-size: 12px; color: #666; margin-top: 20px;">
          You received this email because you're a member of our fellowship.
          <br />
          <a href="${unsubscribeUrl}" style="color: #666;">Unsubscribe</a>
        </p>
      `;

            return sendEmail({
                to: recipient.email,
                subject,
                html: htmlContent,
            });
        });

        const batchResults = await Promise.all(promises);

        batchResults.forEach((result, index) => {
            if (result.success) {
                results.sent++;
            } else {
                results.failed++;
                results.errors.push(`${batch[index].email}: ${result.error}`);
            }
        });

        // Small delay between batches to avoid rate limits
        if (i + batchSize < recipients.length) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
        }
    }

    return results;
}
