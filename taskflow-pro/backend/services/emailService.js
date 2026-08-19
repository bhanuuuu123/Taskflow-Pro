import nodemailer from 'nodemailer';

const createTransporter = () => {
  const port = Number(process.env.EMAIL_PORT) || 587;
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || 'smtp.gmail.com',
    port,
    secure: port === 465, // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

export const sendEmail = async ({ to, subject, html }) => {
  // Silently skip if email credentials are placeholder or not configured
  if (
    !process.env.EMAIL_USER ||
    !process.env.EMAIL_PASS ||
    process.env.EMAIL_USER === 'your_email@gmail.com' ||
    process.env.EMAIL_PASS === 'your_app_password'
  ) {
    console.warn(
      `[Email Service] Email credentials not configured in backend/.env. Skipped sending email to: ${to} | Subject: "${subject}"`
    );
    return;
  }

  try {
    const transporter = createTransporter();
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || `"TaskFlow Pro" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    console.log(`[Email Service] Email sent successfully to ${to} (Message ID: ${info.messageId})`);
    return info;
  } catch (error) {
    console.error(`[Email Service Error] Failed to send email to ${to}:`, error.message);
    throw error;
  }
};

const getPriorityStyle = (priority) => {
  switch (priority) {
    case 'High':
      return { bg: '#fee2e2', text: '#dc2626', border: '#fca5a5' };
    case 'Medium':
      return { bg: '#fef3c7', text: '#d97706', border: '#fcd34d' };
    case 'Low':
      return { bg: '#d1fae5', text: '#059669', border: '#6ee7b7' };
    default:
      return { bg: '#e0e7ff', text: '#4f46e5', border: '#c7d2fe' };
  }
};

const getStatusStyle = (status) => {
  switch (status) {
    case 'Completed':
      return { bg: '#dcfce7', text: '#16a34a' };
    case 'In Progress':
      return { bg: '#e0f2fe', text: '#0284c7' };
    default: // To Do
      return { bg: '#f3f4f6', text: '#4b5563' };
  }
};

export const welcomeEmailTemplate = (userName) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:30px 15px;">
      <tr>
        <td align="center">
          <table width="100%" max-width="580" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06);">
            <!-- Header with Gradient -->
            <tr>
              <td style="background:linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);padding:40px 30px;text-align:center;">
                <div style="display:inline-block;background:rgba(255,255,255,0.2);padding:10px 16px;border-radius:12px;margin-bottom:12px;">
                  <span style="font-size:24px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">⚡ TaskFlow Pro</span>
                </div>
                <h1 style="color:#ffffff;margin:10px 0 0 0;font-size:26px;font-weight:700;line-height:1.3;">Welcome aboard, ${userName}! 🎉</h1>
              </td>
            </tr>
            <!-- Content Body -->
            <tr>
              <td style="padding:32px 30px 24px 30px;color:#1f2937;">
                <p style="font-size:16px;line-height:1.6;color:#374151;margin:0 0 20px 0;">
                  Thank you for joining <strong>TaskFlow Pro</strong>. Your smart workspace for managing tasks, boosting productivity, and hitting your goals effortlessly is ready.
                </p>
                <div style="background-color:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;padding:20px;margin-bottom:28px;">
                  <h3 style="margin:0 0 12px 0;font-size:16px;color:#111827;font-weight:600;">🚀 Here is what you can do right away:</h3>
                  <ul style="margin:0;padding-left:20px;color:#4b5563;font-size:14px;line-height:1.8;">
                    <li><strong>Create & Categorize Tasks:</strong> Organize tasks by Work, Personal, Learning, and more.</li>
                    <li><strong>Interactive Kanban Board:</strong> Drag and drop your tasks across stages.</li>
                    <li><strong>Calendar View:</strong> Plan your deadlines and track upcoming milestones.</li>
                    <li><strong>Smart Email Notifications:</strong> Stay ahead of your schedules automatically.</li>
                  </ul>
                </div>
                <div style="text-align:center;margin:32px 0;">
                  <a href="${clientUrl}/dashboard" style="background:linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);color:#ffffff;text-decoration:none;padding:14px 32px;font-size:15px;font-weight:600;border-radius:10px;display:inline-block;box-shadow:0 4px 12px rgba(99,102,241,0.35);">
                    Go to Your Dashboard &rarr;
                  </a>
                </div>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background-color:#f9fafb;padding:24px 30px;text-align:center;border-top:1px solid #e5e7eb;">
                <p style="color:#6b7280;font-size:13px;margin:0 0 6px 0;">
                  You received this email because you signed up for TaskFlow Pro.
                </p>
                <p style="color:#9ca3af;font-size:12px;margin:0;">
                  &copy; ${new Date().getFullYear()} TaskFlow Pro. All rights reserved.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};

export const taskCreatedTemplate = (userName, task) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const priorityStyle = getPriorityStyle(task.priority);
  const statusStyle = getStatusStyle(task.status);
  const formattedDueDate = task.dueDate
    ? new Date(task.dueDate).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : 'No due date';

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:30px 15px;">
      <tr>
        <td align="center">
          <table width="100%" max-width="580" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06);">
            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg, #4f46e5 0%, #3730a3 100%);padding:30px 30px;text-align:center;">
                <span style="display:inline-block;font-size:20px;font-weight:700;color:#ffffff;letter-spacing:-0.5px;">⚡ TaskFlow Pro</span>
                <h2 style="color:#ffffff;margin:8px 0 0 0;font-size:22px;font-weight:600;">New Task Created</h2>
              </td>
            </tr>
            <!-- Content Body -->
            <tr>
              <td style="padding:28px 30px 24px 30px;color:#1f2937;">
                <p style="font-size:15px;line-height:1.6;color:#374151;margin:0 0 18px 0;">
                  Hi <strong>${userName}</strong>, your new task has been created and scheduled in your workspace:
                </p>

                <!-- Task Details Card -->
                <div style="background:#ffffff;border:1px solid #e5e7eb;border-left:4px solid #6366f1;border-radius:10px;padding:20px;margin-bottom:24px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">
                  <h3 style="margin:0 0 10px 0;font-size:18px;color:#111827;font-weight:700;">
                    ${task.title}
                  </h3>
                  ${
                    task.description
                      ? `<p style="margin:0 0 14px 0;color:#4b5563;font-size:14px;line-height:1.6;white-space:pre-line;">${task.description}</p>`
                      : ''
                  }
                  <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;padding-top:12px;border-top:1px solid #f3f4f6;">
                    <table cellpadding="0" cellspacing="0" style="font-size:13px;width:100%;">
                      <tr>
                        <td style="padding:4px 0;color:#6b7280;width:90px;"><strong>Priority:</strong></td>
                        <td style="padding:4px 0;">
                          <span style="background:${priorityStyle.bg};color:${priorityStyle.text};border:1px solid ${priorityStyle.border};padding:3px 10px;border-radius:9999px;font-size:12px;font-weight:600;">
                            ${task.priority || 'Medium'}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6b7280;"><strong>Category:</strong></td>
                        <td style="padding:4px 0;color:#111827;font-weight:500;">
                          📁 ${task.category || 'General'}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6b7280;"><strong>Status:</strong></td>
                        <td style="padding:4px 0;">
                          <span style="background:${statusStyle.bg};color:${statusStyle.text};padding:3px 10px;border-radius:9999px;font-size:12px;font-weight:600;">
                            ${task.status || 'To Do'}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding:4px 0;color:#6b7280;"><strong>Due Date:</strong></td>
                        <td style="padding:4px 0;color:#111827;font-weight:500;">
                          📅 ${formattedDueDate}
                        </td>
                      </tr>
                    </table>
                  </div>
                </div>

                <div style="text-align:center;margin:28px 0 10px 0;">
                  <a href="${clientUrl}/tasks" style="background:#6366f1;color:#ffffff;text-decoration:none;padding:12px 28px;font-size:14px;font-weight:600;border-radius:8px;display:inline-block;box-shadow:0 3px 10px rgba(99,102,241,0.3);">
                    View Task in TaskFlow Pro &rarr;
                  </a>
                </div>
              </td>
            </tr>
            <!-- Footer -->
            <tr>
              <td style="background-color:#f9fafb;padding:20px 30px;text-align:center;border-top:1px solid #e5e7eb;">
                <p style="color:#6b7280;font-size:12px;margin:0;">
                  This is an automatic notification from TaskFlow Pro.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};

export const taskReminderTemplate = (userName, task) => {
  const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
  const priorityStyle = getPriorityStyle(task.priority);
  const formattedDueDate = task.dueDate ? new Date(task.dueDate).toDateString() : 'Tomorrow';

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:30px 15px;">
      <tr>
        <td align="center">
          <table width="100%" max-width="580" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06);">
            <tr>
              <td style="background:linear-gradient(135deg, #f59e0b 0%, #d97706 100%);padding:30px;text-align:center;">
                <span style="font-size:20px;font-weight:700;color:#ffffff;">⚡ TaskFlow Pro</span>
                <h2 style="color:#ffffff;margin:8px 0 0 0;font-size:22px;font-weight:600;">⏰ Due Date Reminder</h2>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 30px 24px 30px;color:#1f2937;">
                <p style="font-size:15px;line-height:1.6;color:#374151;margin:0 0 16px 0;">
                  Hi <strong>${userName}</strong>, this is a reminder that your task is due tomorrow:
                </p>
                <div style="background:#fffbeb;border:1px solid #fde68a;border-radius:10px;padding:20px;margin-bottom:20px;">
                  <h3 style="margin:0 0 10px 0;font-size:18px;color:#92400e;">${task.title}</h3>
                  <p style="margin:0 0 8px 0;font-size:14px;color:#78350f;"><strong>Due Date:</strong> ${formattedDueDate}</p>
                  <p style="margin:0 0 8px 0;font-size:14px;color:#78350f;"><strong>Priority:</strong> <span style="background:${priorityStyle.bg};color:${priorityStyle.text};padding:2px 8px;border-radius:9999px;font-size:12px;">${task.priority}</span></p>
                  <p style="margin:0;font-size:14px;color:#78350f;"><strong>Category:</strong> ${task.category}</p>
                </div>
                <div style="text-align:center;margin:24px 0 10px 0;">
                  <a href="${clientUrl}/tasks" style="background:#f59e0b;color:#ffffff;text-decoration:none;padding:12px 28px;font-size:14px;font-weight:600;border-radius:8px;display:inline-block;">
                    Review Task &rarr;
                  </a>
                </div>
              </td>
            </tr>
            <tr>
              <td style="background-color:#f9fafb;padding:20px 30px;text-align:center;border-top:1px solid #e5e7eb;">
                <p style="color:#6b7280;font-size:12px;margin:0;">Automated reminder from TaskFlow Pro.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;
};

export const passwordResetTemplate = (userName, resetUrl) => `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
  </head>
  <body style="margin:0;padding:0;background-color:#f4f5f7;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f5f7;padding:30px 15px;">
      <tr>
        <td align="center">
          <table width="100%" max-width="580" style="max-width:580px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.06);">
            <tr>
              <td style="background:linear-gradient(135deg, #6366f1 0%, #4f46e5 100%);padding:30px;text-align:center;">
                <h2 style="color:#ffffff;margin:0;font-size:22px;font-weight:600;">Reset Your Password</h2>
              </td>
            </tr>
            <tr>
              <td style="padding:28px 30px 24px 30px;color:#1f2937;">
                <p style="font-size:15px;line-height:1.6;color:#374151;">Hi ${userName},</p>
                <p style="font-size:15px;line-height:1.6;color:#374151;">We received a request to reset your TaskFlow Pro password. Click the button below to set a new password. This link expires in 30 minutes.</p>
                <div style="text-align:center;margin:28px 0;">
                  <a href="${resetUrl}" style="background:#6366f1;color:#ffffff;text-decoration:none;padding:12px 28px;font-size:14px;font-weight:600;border-radius:8px;display:inline-block;">Reset Password &rarr;</a>
                </div>
                <p style="color:#6b7280;font-size:13px;">If you did not request this, you can safely ignore this email.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
`;
