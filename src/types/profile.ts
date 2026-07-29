export interface ProfileFormValues {
  fullName: string
  email: string
  bio: string
  emailNotifications: boolean
  smsNotifications: boolean
}

export interface ProfileSubmitResult {
  success: boolean
  data: ProfileFormValues
}
