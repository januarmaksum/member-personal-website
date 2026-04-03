import { Router } from 'express';
import { db } from '../db/index.js';
import { templates, userTemplates } from '../db/schema.js';
import { eq, and } from 'drizzle-orm';
import { z } from 'zod';

const router = Router();

// List all templates
router.get('/', async (req, res) => {
  try {
    const allTemplates = await db.select().from(templates);
    res.json(allTemplates);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching templates', error: err });
  }
});

// Update active template for current user
router.post('/activate', async (req, res) => {
  try {
    const { userId, templateId } = z.object({
        userId: z.number(),
        templateId: z.number(),
    }).parse(req.body);

    // Deactivate current template(s)
    await db.update(userTemplates)
      .set({ isActive: false })
      .where(eq(userTemplates.userId, userId));
    
    // Check if user already has a mapping
    const existing = await db.query.userTemplates.findFirst({
        where: and(eq(userTemplates.userId, userId), eq(userTemplates.templateId, templateId)),
    });

    if (existing) {
        await db.update(userTemplates)
          .set({ isActive: true })
          .where(eq(userTemplates.id, existing.id));
    } else {
        await db.insert(userTemplates).values({
          userId,
          templateId,
          isActive: true,
        });
    }

    res.json({ message: 'Template activated' });
  } catch (err) {
    res.status(400).json({ message: 'Error activating template', error: err });
  }
});

export default router;
