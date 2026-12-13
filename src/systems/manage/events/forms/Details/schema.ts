import { z } from 'zod';
import { imageSchema } from '@/lib/utils/commonSchemas';

export const editEventFormSchema = z
  .object({
    clubId: z.string(),
    name: z
      .string()
      .min(3, 'Name must be at least 3 characters')
      .max(100, 'Character limit reached'),
    location: z
      .string()
      .min(1, 'Location is required')
      .max(100, 'Character limit reached'),
    description: z.string().max(1000, 'Character limit reached'),
    startTime: z.date('Invalid date'),
    endTime: z.date('Invalid date'),
    image: imageSchema,
  })
  .refine((data) => data.endTime > data.startTime, {
    message: 'End time must be after start time',
    path: ['endTime'],
  });
