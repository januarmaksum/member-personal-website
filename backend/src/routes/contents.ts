import { Router } from 'express';
import { db } from '../db/index.js';
import { contents } from '../db/schema.js';
import { eq } from 'drizzle-orm';
import { z } from 'zod';

const router = Router();

// Get content for member
router.get('/:userId', async (req, res) => {
  try {
    const userId = parseInt(req.params.userId);
    const result = await db.query.contents.findFirst({
        where: eq(contents.userId, userId),
    });
    res.json(result?.data || {});
  } catch (err) {
    res.status(500).json({ message: 'Error fetching content', error: err });
  }
});

// Update content (bio, contact, portfolio, etc.)
router.post('/save', async (req, res) => {
  try {
    const { userId, data } = z.object({
        userId: z.number(),
        data: z.any(),
    }).parse(req.body);

    const existing = await db.query.contents.findFirst({
        where: eq(contents.userId, userId),
    });

    if (existing) {
        await db.update(contents)
          .set({ data, updatedAt: new Date() })
          .where(eq(contents.userId, userId));
        res.json({ message: 'Content updated' });
    } else {
        await db.insert(contents).values({
          userId,
          data,
        });
        res.json({ message: 'Content created' });
    }
  } catch (err) {
    res.status(400).json({ message: 'Error saving content', error: err });
  }
});

export default router;
