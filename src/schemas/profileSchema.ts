import { z } from 'zod'
import type { ProfileFormValues } from '../types/profile'

export const profileSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, 'Full name is required')
    .min(3, 'Full name must be at least 3 characters'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  bio: z
    .string()
    .trim()
    .max(200, 'Bio must be 200 characters or less'),
  emailNotifications: z.boolean(),
  smsNotifications: z.boolean(),
})

export type ProfileSchemaValues = z.infer<typeof profileSchema>

export const defaultProfileValues: ProfileFormValues = {
  fullName: '',
  email: '',
  bio: '',
  emailNotifications: true,
  smsNotifications: false,
}
