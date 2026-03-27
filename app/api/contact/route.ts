// app/api/contact/route.ts
import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
    },
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { name, email, subject, message, budget } = body;

        // Basic validation
        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Name, email, and message are required." },
                { status: 400 }
            );
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return NextResponse.json(
                { error: "Invalid email address." },
                { status: 400 }
            );
        }

        await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
            to: process.env.GMAIL_USER,
            replyTo: email,
            subject: subject
                ? `[Portfolio] ${subject}`
                : `[Portfolio] New message from ${name}`,
            html: `
        <div style="font-family: 'DM Sans', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #07090F; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.08);">
          
          <!-- Header -->
          <div style="background: linear-gradient(135deg, #0F1522 0%, #1A2035 100%); padding: 32px 36px; border-bottom: 1px solid rgba(255,255,255,0.06);">
            <p style="margin: 0 0 6px; font-size: 11px; font-weight: 600; letter-spacing: 0.15em; text-transform: uppercase; color: #C4FF4D;">
              New Message
            </p>
            <h1 style="margin: 0; font-size: 24px; font-weight: 700; color: #E4EAF6;">
              ${name} reached out
            </h1>
          </div>

          <!-- Body -->
          <div style="padding: 32px 36px;">
            
            <!-- Sender info -->
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 28px;">
              <tr>
                <td style="padding: 10px 14px; background: #0F1522; border-radius: 8px 8px 0 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">From</span>
                  <p style="margin: 3px 0 0; color: #E4EAF6; font-size: 15px;">${name}</p>
                </td>
              </tr>
              <tr>
                <td style="padding: 10px 14px; background: #0F1522; border-bottom: 1px solid rgba(255,255,255,0.05);">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Email</span>
                  <p style="margin: 3px 0 0; color: #C4FF4D; font-size: 15px;">
                    <a href="mailto:${email}" style="color: #C4FF4D; text-decoration: none;">${email}</a>
                  </p>
                </td>
              </tr>
              ${budget
                    ? `<tr>
                <td style="padding: 10px 14px; background: #0F1522; border-radius: 0 0 8px 8px;">
                  <span style="font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Budget</span>
                  <p style="margin: 3px 0 0; color: #E4EAF6; font-size: 15px;">${budget}</p>
                </td>
              </tr>`
                    : ""
                }
            </table>

            <!-- Message -->
            <div style="background: #0F1522; border-radius: 8px; padding: 20px 22px; border-left: 3px solid #C4FF4D;">
              <p style="margin: 0 0 8px; font-size: 11px; color: #7A90AA; text-transform: uppercase; letter-spacing: 0.1em;">Message</p>
              <p style="margin: 0; color: #D0D8EC; font-size: 15px; line-height: 1.7; white-space: pre-wrap;">${message}</p>
            </div>

            <!-- Reply CTA -->
            <div style="margin-top: 28px; text-align: center;">
              <a href="mailto:${email}?subject=Re: ${subject || `Your message`}"
                style="display: inline-block; padding: 13px 32px; background: #C4FF4D; color: #07090F; font-weight: 700; font-size: 14px; border-radius: 100px; text-decoration: none; letter-spacing: 0.02em;">
                Reply to ${name.split(" ")[0]}
              </a>
            </div>
          </div>

          <!-- Footer -->
          <div style="padding: 18px 36px; background: #0B0F1A; border-top: 1px solid rgba(255,255,255,0.06);">
            <p style="margin: 0; font-size: 12px; color: #4B5A73; text-align: center;">
              Sent via umairamir.com contact form
            </p>
          </div>
        </div>
      `,
        });

        // Auto-reply to sender
        await transporter.sendMail({
            from: `"Umair Amir" <${process.env.GMAIL_USER}>`,
            to: email,
            subject: `Got your message — I'll get back to you soon`,
            html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #333;">
          <h2 style="font-size: 22px; margin-bottom: 16px;">Hey ${name.split(" ")[0]}, thanks for reaching out.</h2>
          <p style="font-size: 15px; line-height: 1.7; color: #555; margin-bottom: 20px;">
            I've received your message and I'll get back to you within 24 hours. If it's urgent, you can also find me on 
            <a href="https://www.linkedin.com/in/umair-amir/" style="color: #558B2F;">LinkedIn</a>.
          </p>
          <p style="font-size: 15px; line-height: 1.7; color: #555;">
            — Umair
          </p>
          <hr style="border: none; border-top: 1px solid #eee; margin: 28px 0;" />
          <p style="font-size: 12px; color: #aaa;">umairamir.com</p>
        </div>
      `,
        });

        return NextResponse.json({ success: true });
    } catch (err) {
        console.error("Contact form error:", err);
        return NextResponse.json(
            { error: "Failed to send message. Please try again." },
            { status: 500 }
        );
    }
}