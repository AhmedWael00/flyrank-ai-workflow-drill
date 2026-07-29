import { z } from 'zod'

export const profileSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(1, 'First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be 50 characters or less'),
  lastName: z
    .string()
    .trim()
    .min(1, 'Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be 50 characters or less'),
  email: z
    .string()
    .trim()
    .min(1, 'Email is required')
    .email('Please enter a valid email address'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^\+?[\d\s\-().]{7,20}$/.test(val),
      'Please enter a valid phone number',
    ),
  bio: z
    .string()
    .trim()
    .max(500, 'Bio must be 500 characters or less')
    .optional(),
  website: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^https?:\/\/.+\..+/.test(val),
      'Please enter a valid URL (include http:// or https://)',
    ),
  location: z
    .string()
    .trim()
    .max(100, 'Location must be 100 characters or less')
    .optional(),
  timezone: z.string().min(1, 'Please select a timezone'),
  emailNotifications: z.boolean(),
  marketingEmails: z.boolean(),
})

export const defaultProfileValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  bio: '',
  website: '',
  location: '',
  timezone: 'America/New_York',
  emailNotifications: true,
  marketingEmails: false,
}
