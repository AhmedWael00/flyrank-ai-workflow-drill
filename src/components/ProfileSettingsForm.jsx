import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, User } from 'lucide-react'
import {
  defaultProfileValues,
  profileSchema,
} from '../schemas/profileSchema'

const TIMEZONES = [
  { value: 'America/New_York', label: 'Eastern Time (ET)' },
  { value: 'America/Chicago', label: 'Central Time (CT)' },
  { value: 'America/Denver', label: 'Mountain Time (MT)' },
  { value: 'America/Los_Angeles', label: 'Pacific Time (PT)' },
  { value: 'Europe/London', label: 'London (GMT)' },
  { value: 'Europe/Paris', label: 'Paris (CET)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST)' },
]

const inputClassName =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50'

function Field({ label, id, error, hint, children }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p className="text-xs text-slate-500">{hint}</p>
      )}
      {error && (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

function Section({ title, description, children }) {
  return (
    <section className="space-y-5">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

export default function ProfileSettingsForm() {
  const [savedData, setSavedData] = useState(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: defaultProfileValues,
    mode: 'onBlur',
  })

  const bio = watch('bio') ?? ''

  async function onSubmit(data) {
    await new Promise((resolve) => setTimeout(resolve, 800))
    setSavedData(data)
  }

  function handleReset() {
    reset(defaultProfileValues)
    setSavedData(null)
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
          <User className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Profile Settings
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Update your personal information and notification preferences.
          </p>
        </div>
      </div>

      {savedData && (
        <div
          className="mb-6 flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800"
          role="status"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          Your profile has been saved successfully.
        </div>
      )}

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white shadow-sm"
      >
        <div className="space-y-8 p-6 sm:p-8">
          <Section
            title="Personal Information"
            description="Your name and public profile details."
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="First name" id="firstName" error={errors.firstName?.message}>
                <input
                  id="firstName"
                  type="text"
                  autoComplete="given-name"
                  className={inputClassName}
                  aria-invalid={errors.firstName ? 'true' : 'false'}
                  {...register('firstName')}
                />
              </Field>

              <Field label="Last name" id="lastName" error={errors.lastName?.message}>
                <input
                  id="lastName"
                  type="text"
                  autoComplete="family-name"
                  className={inputClassName}
                  aria-invalid={errors.lastName ? 'true' : 'false'}
                  {...register('lastName')}
                />
              </Field>
            </div>

            <Field
              label="Bio"
              id="bio"
              error={errors.bio?.message}
              hint={`${bio.length}/500 characters`}
            >
              <textarea
                id="bio"
                rows={4}
                placeholder="Tell us a little about yourself..."
                className={`${inputClassName} resize-y`}
                aria-invalid={errors.bio ? 'true' : 'false'}
                {...register('bio')}
              />
            </Field>

            <Field label="Location" id="location" error={errors.location?.message}>
              <input
                id="location"
                type="text"
                autoComplete="address-level2"
                placeholder="City, Country"
                className={inputClassName}
                aria-invalid={errors.location ? 'true' : 'false'}
                {...register('location')}
              />
            </Field>
          </Section>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <Section
            title="Contact"
            description="How we can reach you."
          >
            <Field label="Email address" id="email" error={errors.email?.message}>
              <input
                id="email"
                type="email"
                autoComplete="email"
                className={inputClassName}
                aria-invalid={errors.email ? 'true' : 'false'}
                {...register('email')}
              />
            </Field>

            <Field
              label="Phone number"
              id="phone"
              error={errors.phone?.message}
              hint="Optional"
            >
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 (555) 000-0000"
                className={inputClassName}
                aria-invalid={errors.phone ? 'true' : 'false'}
                {...register('phone')}
              />
            </Field>

            <Field
              label="Website"
              id="website"
              error={errors.website?.message}
              hint="Optional — include https://"
            >
              <input
                id="website"
                type="url"
                autoComplete="url"
                placeholder="https://example.com"
                className={inputClassName}
                aria-invalid={errors.website ? 'true' : 'false'}
                {...register('website')}
              />
            </Field>
          </Section>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <Section
            title="Preferences"
            description="Timezone and notification settings."
          >
            <Field label="Timezone" id="timezone" error={errors.timezone?.message}>
              <select
                id="timezone"
                className={inputClassName}
                aria-invalid={errors.timezone ? 'true' : 'false'}
                {...register('timezone')}
              >
                {TIMEZONES.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </Field>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  {...register('emailNotifications')}
                />
                <span>
                  <span className="block text-sm font-medium text-slate-900">
                    Email notifications
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    Receive updates about account activity and security alerts.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-slate-200 p-4 transition-colors hover:bg-slate-50">
                <input
                  type="checkbox"
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  {...register('marketingEmails')}
                />
                <span>
                  <span className="block text-sm font-medium text-slate-900">
                    Marketing emails
                  </span>
                  <span className="mt-0.5 block text-sm text-slate-500">
                    Get product news, tips, and promotional offers.
                  </span>
                </span>
              </label>
            </div>
          </Section>
        </div>

        <div className="flex flex-col-reverse gap-3 px-6 py-4 sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSubmitting}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reset
          </button>
          <button
            type="submit"
            disabled={isSubmitting || !isDirty}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSubmitting && (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            )}
            {isSubmitting ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
