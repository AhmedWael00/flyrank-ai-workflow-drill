import { describe, expect, it } from 'vitest'
import { profileSchema } from './profileSchema'

describe('profileSchema', () => {
  const validData = {
    fullName: 'Jane Doe',
    email: 'jane@example.com',
    bio: 'Software engineer based in NYC.',
    emailNotifications: true,
    smsNotifications: false,
  }

  it('accepts valid profile data', () => {
    const result = profileSchema.safeParse(validData)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data).toEqual(validData)
    }
  })

  it('accepts empty bio as optional', () => {
    const result = profileSchema.safeParse({ ...validData, bio: '' })
    expect(result.success).toBe(true)
  })

  describe('fullName', () => {
    it('rejects empty full name', () => {
      const result = profileSchema.safeParse({ ...validData, fullName: '' })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.fullName).toContain(
          'Full name is required',
        )
      }
    })

    it('rejects full name shorter than 3 characters', () => {
      const result = profileSchema.safeParse({ ...validData, fullName: 'Jo' })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.fullName).toContain(
          'Full name must be at least 3 characters',
        )
      }
    })

    it('trims whitespace from full name', () => {
      const result = profileSchema.safeParse({
        ...validData,
        fullName: '  Jane Doe  ',
      })
      expect(result.success).toBe(true)
      if (result.success) {
        expect(result.data.fullName).toBe('Jane Doe')
      }
    })
  })

  describe('email', () => {
    it('rejects invalid email format', () => {
      const result = profileSchema.safeParse({
        ...validData,
        email: 'not-an-email',
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toContain(
          'Please enter a valid email address',
        )
      }
    })

    it('rejects empty email', () => {
      const result = profileSchema.safeParse({ ...validData, email: '' })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.email).toContain(
          'Email is required',
        )
      }
    })
  })

  describe('bio', () => {
    it('rejects bio longer than 200 characters', () => {
      const result = profileSchema.safeParse({
        ...validData,
        bio: 'a'.repeat(201),
      })
      expect(result.success).toBe(false)
      if (!result.success) {
        expect(result.error.flatten().fieldErrors.bio).toContain(
          'Bio must be 200 characters or less',
        )
      }
    })

    it('accepts bio at exactly 200 characters', () => {
      const result = profileSchema.safeParse({
        ...validData,
        bio: 'a'.repeat(200),
      })
      expect(result.success).toBe(true)
    })
  })
})
