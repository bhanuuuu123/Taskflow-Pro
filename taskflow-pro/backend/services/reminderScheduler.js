import cron from 'node-cron';
import Task from '../models/Task.js';
import User from '../models/User.js';
import { sendEmail, taskReminderTemplate } from './emailService.js';

// Runs every day at 08:00 server time and emails users about tasks due tomorrow.
export const startReminderScheduler = () => {
  cron.schedule('0 8 * * *', async () => {
    try {
      const tomorrowStart = new Date();
      tomorrowStart.setDate(tomorrowStart.getDate() + 1);
      tomorrowStart.setHours(0, 0, 0, 0);

      const tomorrowEnd = new Date(tomorrowStart);
      tomorrowEnd.setHours(23, 59, 59, 999);

      const tasks = await Task.find({
        dueDate: { $gte: tomorrowStart, $lte: tomorrowEnd },
        status: { $ne: 'Completed' },
        reminderSent: false,
      });

      for (const task of tasks) {
        const user = await User.findById(task.user);
        if (!user) continue;

        await sendEmail({
          to: user.email,
          subject: `Reminder: "${task.title}" is due tomorrow`,
          html: taskReminderTemplate(user.name, task),
        });

        task.reminderSent = true;
        await task.save();
      }

      if (tasks.length) {
        console.log(`Sent ${tasks.length} due-date reminder email(s).`);
      }
    } catch (error) {
      console.error('Reminder scheduler error:', error.message);
    }
  });
};
