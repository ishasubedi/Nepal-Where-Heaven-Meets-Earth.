import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import AuthLayout from '../../components/auth/AuthLayout'
import { authService } from '../../services/authService'
import { useAuth } from '../../context/AuthContext'

const schema = z
  .object({
    name: z.string().min(2, 'Enter your name'),
    email: z.string().email('Enter a valid email'),
    password: z.string().min(8, 'At least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })
type FormValues = z.infer<typeof schema>

const ROLES = [
  { value: 'tourist', label: 'Tourist' },
  { value: 'guide', label: 'Guide' },
  { value: 'hotel_owner', label: 'Hotel owner' },
  { value: 'homestay_owner', label: 'Homestay owner' },
  { value: 'blogger', label: 'Blogger' },
]

export default function RegisterPage() {
  const { setSession } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('tourist')
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  async function onSubmit(values: FormValues) {
    setServerError(null)
    try {
      const { user, accessToken } = await authService.register({
        name: values.name,
        email: values.email,
        password: values.password,
      })
      setSession(user, accessToken)
      navigate('/')
    } catch (err: any) {
      setServerError(err?.response?.data?.message || 'Something went wrong. Try again.')
    }
  }

  return (
    <AuthLayout title="Create your account" subtitle="A few details and you're in.">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="text-sm text-stone-300 block mb-1.5">Full name</label>
          <input
            {...register('name')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.name && <p className="text-rhododendron-600 text-xs mt-1">{errors.name.message}</p>}
        </div>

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
          <label className="text-sm text-stone-300 block mb-1.5">Password</label>
          <input
            type="password"
            {...register('password')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.password && <p className="text-rhododendron-600 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div>
          <label className="text-sm text-stone-300 block mb-1.5">Confirm password</label>
          <input
            type="password"
            {...register('confirmPassword')}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          />
          {errors.confirmPassword && (
            <p className="text-rhododendron-600 text-xs mt-1">{errors.confirmPassword.message}</p>
          )}
        </div>

        <div>
          <label className="text-sm text-stone-300 block mb-1.5">I'm joining as</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-everest-700/30 border border-snow-50/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-golden-500"
          >
            {ROLES.map((r) => (
              <option key={r.value} value={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>

        {serverError && <p className="text-rhododendron-600 text-sm">{serverError}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-rhododendron-600 hover:bg-rhododendron-700 transition-colors font-medium py-3 rounded-full disabled:opacity-60"
        >
          {isSubmitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="text-sm text-stone-400 mt-8">
        Already have an account?{' '}
        <Link to="/login" className="text-golden-500 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
