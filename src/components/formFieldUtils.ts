export function fieldDescribedBy(
  id: string,
  options: { hint?: string; error?: string } = {},
): string | undefined {
  const ids = [
    options.hint ? `${id}-hint` : undefined,
    options.error ? `${id}-error` : undefined,
  ].filter(Boolean)

  return ids.length > 0 ? ids.join(' ') : undefined
}

export const inputClassName =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:cursor-not-allowed disabled:bg-slate-50 aria-[invalid=true]:border-red-500 aria-[invalid=true]:focus:border-red-500 aria-[invalid=true]:focus:ring-red-500/20'

export function inputAriaProps(id: string, error?: string, hint?: string) {
  return {
    id,
    'aria-invalid': error ? ('true' as const) : undefined,
    'aria-describedby': fieldDescribedBy(id, { hint: hint || undefined, error }),
  }
}
