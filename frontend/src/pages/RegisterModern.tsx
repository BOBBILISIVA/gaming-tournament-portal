import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Eye, EyeOff, UserPlus, User, Mail, Lock, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'

interface RegisterFormData {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName: string
  lastName: string
}

const schema = yup.object({
  username: yup.string().min(3, 'Username must be at least 3 characters').required('Username is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password')], 'Passwords must match')
    .required('Confirm password is required'),
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required')
})

const RegisterModern: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: yupResolver(schema)
  })

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: data.username,
          email: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName
        })
      })

      if (response.ok) {
        toast.success('Registration successful! Please login.')
        navigate('/login')
      } else {
        const error = await response.json()
        toast.error(error.message || 'Registration failed')
      }
    } catch (error) {
      toast.error('Network error. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="card-glass w-full max-w-lg animate-fade-in-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-green-500 to-blue-600 flex items-center justify-center shadow-lg">
            <UserPlus className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Create Account</h1>
          <p className="text-white/80">Join the tournament community</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Name Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
                <User className="h-5 w-5" />
              </div>
              <input
                type="text"
                id="firstName"
                {...register('firstName')}
                className={`input-field pl-12 ${errors.firstName ? 'border-red-400 focus:ring-red-500/30' : ''}`}
                placeholder="First Name"
              />
              {errors.firstName && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠</span>
                  {errors.firstName.message}
                </p>
              )}
            </div>
            <div className="relative">
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
                <User className="h-5 w-5" />
              </div>
              <input
                type="text"
                id="lastName"
                {...register('lastName')}
                className={`input-field pl-12 ${errors.lastName ? 'border-red-400 focus:ring-red-500/30' : ''}`}
                placeholder="Last Name"
              />
              {errors.lastName && (
                <p className="text-red-400 text-sm mt-2 flex items-center">
                  <span className="mr-1">⚠</span>
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Username Field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
              <User className="h-5 w-5" />
            </div>
            <input
              type="text"
              id="username"
              {...register('username')}
              className={`input-field pl-12 ${errors.username ? 'border-red-400 focus:ring-red-500/30' : ''}`}
              placeholder="Username"
            />
            {errors.username && (
              <p className="text-red-400 text-sm mt-2 flex items-center">
                <span className="mr-1">⚠</span>
                {errors.username.message}
              </p>
            )}
          </div>

          {/* Email Field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
              <Mail className="h-5 w-5" />
            </div>
            <input
              type="email"
              id="email"
              {...register('email')}
              className={`input-field pl-12 ${errors.email ? 'border-red-400 focus:ring-red-500/30' : ''}`}
              placeholder="Email"
            />
            {errors.email && (
              <p className="text-red-400 text-sm mt-2 flex items-center">
                <span className="mr-1">⚠</span>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
              <Lock className="h-5 w-5" />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              {...register('password')}
              className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-400 focus:ring-red-500/30' : ''}`}
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
            {errors.password && (
              <p className="text-red-400 text-sm mt-2 flex items-center">
                <span className="mr-1">⚠</span>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password Field */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/60 z-10">
              <Lock className="h-5 w-5" />
            </div>
            <input
              type={showConfirmPassword ? 'text' : 'password'}
              id="confirmPassword"
              {...register('confirmPassword')}
              className={`input-field pl-12 pr-12 ${errors.confirmPassword ? 'border-red-400 focus:ring-red-500/30' : ''}`}
              placeholder="Confirm Password"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
            >
              {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
            {errors.confirmPassword && (
              <p className="text-red-400 text-sm mt-2 flex items-center">
                <span className="mr-1">⚠</span>
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none group"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="loading-spinner h-5 w-5 mr-2"></div>
                Creating Account...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <span>Create Account</span>
                <ArrowRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            )}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/20"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-transparent text-white/80">
                Already have an account?
              </span>
            </div>
          </div>
          <Link
            to="/login"
            className="inline-flex items-center mt-4 px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl transition-all duration-200 hover:scale-105"
          >
            <span className="font-medium">Sign In</span>
            <ArrowRight className="h-4 w-4 ml-2" />
          </Link>
        </div>

        {/* Decorative Elements */}
        <div className="absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-br from-green-400/20 to-blue-500/20 rounded-full blur-xl"></div>
        <div className="absolute -bottom-2 -left-2 w-16 h-16 bg-gradient-to-br from-purple-400/20 to-pink-500/20 rounded-full blur-xl"></div>
      </div>
    </div>
  )
}

export default RegisterModern
