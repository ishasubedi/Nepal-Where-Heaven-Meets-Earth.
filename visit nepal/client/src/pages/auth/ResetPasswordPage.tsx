import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '../../components/auth/AuthLayout'
import { authService } from '../../services/authService'

const schema = z
  .object({
    password: z.string().min(8, 'At least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
type FormValues = z.infer<typeof schema>

export default function ResetPasswordPage() {
  const { token } = useParams<{ token: string }>()
  const navigate = useNavigate()
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    try {
      await authService.resetPassword(token!, values.password)
      navigate('/login')
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'That reset link is invalid or expired.')
    }
  }

  return (
    <AuthLayout title="Set a new password" subtitle="Choose something you haven't used before.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm text-stone-300 block mb-1.5">New password</label>
          <input
            type="password"
            {...register('password')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.password && <p className="text-rhododendron-600 text-xs mt-1">{errors.password.message}</p>}
        </div>
        <div>
          <label className="text-sm text-stone-300 block mb-1.5">Confirm new password</label>
          <input
            type="password"
            {...register('confirmPassword')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.confirmPassword && (
            <p className="text-rhododendron-600 text-xs mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>
        {serverError && <p className="text-rhododendron-600 text-sm">{serverError}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-medium py-3 rounded-full disabled:opacity-60"
        >
          {isSubmitting ? 'Saving…' : 'Reset password'}
        </button>
      </form>
      <p className="text-sm text-stone-400 mt-8">
        <Link to="/login" className="text-golden-500 hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
