import { useCallback, useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2, User } from 'lucide-react'
import { submitProfile } from '../api/submitProfile'
import {
  defaultProfileValues,
  profileSchema,
} from '../schemas/profileSchema'
import type { ProfileFormValues } from '../types/profile'
import { FormField } from './FormField'
import { inputAriaProps, inputClassName } from './formFieldUtils'
import { Toast } from './Toast'
import { ToggleSwitch } from './ToggleSwitch'

export function ProfileSettings() {
  const [showToast, setShowToast] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting, isDirty },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: defaultProfileValues,
    mode: 'onBlur',
  })

  const bio = watch('bio') ?? ''
  const dismissToast = useCallback(() => setShowToast(false), [])

  async function onSubmit(data: ProfileFormValues) {
    await submitProfile(data)
    setShowToast(true)
    reset(data)
  }

  return (
    <>
      <div className="mx-auto w-full max-w-lg px-4 py-10 sm:px-6">
        <header className="mb-8 flex items-start gap-4">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600"
            aria-hidden="true"
          >
            <User className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Profile Settings
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your account details and notification preferences.
            </p>
          </div>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          aria-label="Profile settings form"
        >
          <FormField
            label="Full Name"
            id="fullName"
            error={errors.fullName?.message}
          >
            <input
              type="text"
              autoComplete="name"
              className={inputClassName}
              {...register('fullName')}
              {...inputAriaProps('fullName', errors.fullName?.message)}
            />
          </FormField>

          <FormField label="Email" id="email" error={errors.email?.message}>
            <input
              type="email"
              autoComplete="email"
              className={inputClassName}
              {...register('email')}
              {...inputAriaProps('email', errors.email?.message)}
            />
          </FormField>

          <FormField
            label="Bio"
            id="bio"
            error={errors.bio?.message}
            hint={`Optional · ${bio.length}/200 characters`}
          >
            <textarea
              rows={4}
              placeholder="Tell us a little about yourself..."
              className={`${inputClassName} resize-y`}
              {...register('bio')}
              {...inputAriaProps(
                'bio',
                errors.bio?.message,
                errors.bio?.message
                  ? undefined
                  : `Optional · ${bio.length}/200 characters`,
              )}
            />
          </FormField>

          <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-slate-700">
              Notification Preferences
            </legend>

            <Controller
              name="emailNotifications"
              control={control}
              render={({ field }) => (
                <ToggleSwitch
                  id="emailNotifications"
                  label="Email notifications"
                  description="Receive account updates and security alerts via email."
                  checked={field.value}
                  onChange={field.onChange}
                  disabled={isSubmitting}
                />
              )}
            />

            <Controller
              name="smsNotifications"
              control={control}
              render={({ field }) => (
                <ToggleSwitch
                  id="smsNotifications"
                  label="SMS notifications"
                  description="Receive time-sensitive alerts via text message."
                  checked={field.value}
                  onChange={field.onChange}
                  disabled={isSubmitting}
                />
              )}
            />
          </fieldset>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting || !isDirty}
              className="inline-flex min-w-32 items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  <span>Saving...</span>
                  <span className="sr-only">Saving profile settings</span>
                </>
              ) : (
                'Save changes'
              )}
            </button>
          </div>
        </form>
      </div>

      {showToast && (
        <Toast
          message="Profile settings saved successfully."
          onDismiss={dismissToast}
        />
      )}
    </>
  )
}

export default ProfileSettings
