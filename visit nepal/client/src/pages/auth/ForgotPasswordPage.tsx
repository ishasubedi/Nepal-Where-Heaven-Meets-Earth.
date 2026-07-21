import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '../../components/auth/AuthLayout'
import { authService } from '../../services/authService'

const schema = z.object({ email: z.string().email('Enter a valid email') })
type FormValues = z.infer<typeof schema>

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    await authService.forgotPassword(values.email).catch(() => {})
    // Always show the same confirmation regardless of whether the email
    // exists, so the form can't be used to enumerate accounts.
    setSent(true)
  }

  if (sent) {
    return (
      <AuthLayout title="Check your inbox" subtitle="">
        <p className="text-stone-300 text-sm">
          If an account exists for that email, we've sent a link to reset your password.
        </p>
        <Link to="/login" className="text-golden-500 text-sm hover:underline mt-6 inline-block">
          Back to sign in
        </Link>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout title="Reset your password" subtitle="Enter your email and we'll send you a reset link.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm text-stone-300 block mb-1.5">Email</label>
          <input
            type="email"
            {...register('email')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.email && <p className="text-rhododendron-600 text-xs mt-1">{errors.email.message}</p>}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-medium py-3 rounded-full disabled:opacity-60"
        >
          {isSubmitting ? 'Sending…' : 'Send reset link'}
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
