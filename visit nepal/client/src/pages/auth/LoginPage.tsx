import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '../../components/auth/AuthLayout'
import { authService } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})
type FormValues = z.infer<typeof schema>

export default function LoginPage() {
  const { setSession } = useAuth()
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
      const { user, accessToken } = await authService.login(values)
      setSession(user, accessToken)
      navigate('/')
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Something went wrong. Try again.')
    }
  }

  return (
    <AuthLayout title="Welcome back" subtitle="Sign in to continue planning your journey.">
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

        <div>
          <div className="flex justify-between items-baseline mb-1.5">
            <label className="text-sm text-stone-300">Password</label>
            <Link to="/forgot-password" className="text-xs text-golden-500 hover:underline">
              Forgot password?
            </Link>
          </div>
          <input
            type="password"
            {...register('password')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.password && <p className="text-rhododendron-600 text-xs mt-1">{errors.password.message}</p>}
        </div>

        {serverError && <p className="text-rhododendron-600 text-sm">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-medium py-3 rounded-full disabled:opacity-60"
        >
          {isSubmitting ? 'Signing in…' : 'Sign in'}
        </button>

        <button
          type="button"
          className="w-full border border-snow-50/20 hover:border-snow-50/40 transition-colors font-medium py-3 rounded-full"
        >
          Continue with Google
        </button>
      </form>

      <p className="text-sm text-stone-400 mt-8">
        New to Hidden Nepal?{' '}
        <Link to="/register" className="text-golden-500 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  )
}
