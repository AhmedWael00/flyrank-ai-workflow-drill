import type { ProfileFormValues, ProfileSubmitResult } from '../types/profile'

export async function submitProfile(
  data: ProfileFormValues,
): Promise<ProfileSubmitResult> {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return {
    success: true,
    data,
  }
}
