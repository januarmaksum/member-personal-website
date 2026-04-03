import { Router } from 'express';
import { db } from '../db/index.js';
import { users, contents, userTemplates, templates } from '../db/schema.js';
import { eq, and } from 'drizzle-orm';

const router = Router();

// Public endpoint for viewing a member's website
router.get('/:email', async (req, res) => {
  try {
    const email = req.params.email;
    const user = await db.query.users.findFirst({
        where: eq(users.email, email),
    });

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    const content = await db.query.contents.findFirst({
        where: eq(contents.userId, user.id),
    });

    const activeUserTemplate = await db.query.userTemplates.findFirst({
        where: and(eq(userTemplates.userId, user.id), eq(userTemplates.isActive, true)),
        with: {
          template: true,
        },
    });

    res.json({
        user: { name: user.name, email: user.email },
        content: content?.data || {},
        template: activeUserTemplate?.template || null,
    });

  } catch (err) {
    res.status(500).json({ message: 'Error fetching public website content', error: err });
  }
});

export default router;
