'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

/**
 * Advanced Form Handling with React Hook Form + Zod
 * 
 * Interview topics covered:
 * 1. Form validation with Zod schema
 * 2. React Hook Form for performance (uncontrolled components)
 * 3. Error handling and display
 * 4. TypeScript integration
 * 5. Submission handling
 */

// Zod schema for form validation
const userSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  email: z.string().email('Please enter a valid email address'),
  age: z
    .number()
    .min(18, 'You must be at least 18 years old')
    .max(120, 'Please enter a valid age'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    ),
  confirmPassword: z.string(),
  role: z.enum(['user', 'admin', 'moderator'], {
    required_error: 'Please select a role',
  }),
  agreeToTerms: z.boolean().refine((val) => val === true, {
    message: 'You must agree to the terms and conditions',
  }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

// TypeScript type inferred from Zod schema
type UserFormData = z.infer<typeof userSchema>;

export default function FormsPage() {
  const [submittedData, setSubmittedData] = useState<UserFormData | null>(null);

  // React Hook Form setup with Zod resolver
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isDirty, isValid },
    reset,
    watch,
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    mode: 'onBlur', // Validate on blur
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      age: 18,
      password: '',
      confirmPassword: '',
      role: 'user',
      agreeToTerms: false,
    },
  });

  // Watch specific field (demonstrates real-time value access)
  const watchPassword = watch('password');

  // Form submission handler
  const onSubmit = async (data: UserFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', data);
    setSubmittedData(data);
  };

  const handleReset = () => {
    reset();
    setSubmittedData(null);
  };

  return (
    <div className='max-w-3xl mx-auto space-y-6'>
      <div>
        <h1 className='text-3xl font-bold mb-2'>Advanced Form Handling</h1>
        <p className='text-muted-foreground'>
          React Hook Form + Zod validation - a common pattern in modern React applications
        </p>
      </div>

      <Card>
        <CardHeader>
          <h2 className='text-xl font-semibold'>User Registration Form</h2>
          <p className='text-sm text-muted-foreground'>
            Demonstrates validation, error handling, and TypeScript integration
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
            {/* First Name & Last Name - Grid Layout */}
            <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
              <div>
                <label htmlFor='firstName' className='block text-sm font-medium mb-2'>
                  First Name *
                </label>
                <input
                  id='firstName'
                  type='text'
                  {...register('firstName')}
                  className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                    errors.firstName
                      ? 'border-red-500 dark:border-red-500'
                      : 'dark:border-gray-700'
                  }`}
                  aria-invalid={errors.firstName ? 'true' : 'false'}
                  aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                />
                {errors.firstName && (
                  <p id='firstName-error' className='text-red-500 text-sm mt-1' role='alert'>
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor='lastName' className='block text-sm font-medium mb-2'>
                  Last Name *
                </label>
                <input
                  id='lastName'
                  type='text'
                  {...register('lastName')}
                  className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                    errors.lastName
                      ? 'border-red-500 dark:border-red-500'
                      : 'dark:border-gray-700'
                  }`}
                  aria-invalid={errors.lastName ? 'true' : 'false'}
                />
                {errors.lastName && (
                  <p className='text-red-500 text-sm mt-1' role='alert'>
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor='email' className='block text-sm font-medium mb-2'>
                Email Address *
              </label>
              <input
                id='email'
                type='email'
                {...register('email')}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                  errors.email ? 'border-red-500 dark:border-red-500' : 'dark:border-gray-700'
                }`}
                aria-invalid={errors.email ? 'true' : 'false'}
              />
              {errors.email && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Age */}
            <div>
              <label htmlFor='age' className='block text-sm font-medium mb-2'>
                Age *
              </label>
              <input
                id='age'
                type='number'
                {...register('age', { valueAsNumber: true })}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                  errors.age ? 'border-red-500 dark:border-red-500' : 'dark:border-gray-700'
                }`}
                aria-invalid={errors.age ? 'true' : 'false'}
              />
              {errors.age && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.age.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label htmlFor='password' className='block text-sm font-medium mb-2'>
                Password *
              </label>
              <input
                id='password'
                type='password'
                {...register('password')}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                  errors.password ? 'border-red-500 dark:border-red-500' : 'dark:border-gray-700'
                }`}
                aria-invalid={errors.password ? 'true' : 'false'}
              />
              {errors.password && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.password.message}
                </p>
              )}
              {watchPassword && watchPassword.length > 0 && (
                <div className='mt-2 text-xs space-y-1'>
                  <p className={watchPassword.length >= 8 ? 'text-green-600' : 'text-gray-500'}>
                    {watchPassword.length >= 8 ? '✓' : '○'} At least 8 characters
                  </p>
                  <p className={/[A-Z]/.test(watchPassword) ? 'text-green-600' : 'text-gray-500'}>
                    {/[A-Z]/.test(watchPassword) ? '✓' : '○'} One uppercase letter
                  </p>
                  <p className={/[a-z]/.test(watchPassword) ? 'text-green-600' : 'text-gray-500'}>
                    {/[a-z]/.test(watchPassword) ? '✓' : '○'} One lowercase letter
                  </p>
                  <p className={/\d/.test(watchPassword) ? 'text-green-600' : 'text-gray-500'}>
                    {/\d/.test(watchPassword) ? '✓' : '○'} One number
                  </p>
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor='confirmPassword' className='block text-sm font-medium mb-2'>
                Confirm Password *
              </label>
              <input
                id='confirmPassword'
                type='password'
                {...register('confirmPassword')}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                  errors.confirmPassword
                    ? 'border-red-500 dark:border-red-500'
                    : 'dark:border-gray-700'
                }`}
                aria-invalid={errors.confirmPassword ? 'true' : 'false'}
              />
              {errors.confirmPassword && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Role Selection */}
            <div>
              <label htmlFor='role' className='block text-sm font-medium mb-2'>
                Role *
              </label>
              <select
                id='role'
                {...register('role')}
                className={`w-full px-4 py-2 border rounded-lg dark:bg-gray-800 ${
                  errors.role ? 'border-red-500 dark:border-red-500' : 'dark:border-gray-700'
                }`}
                aria-invalid={errors.role ? 'true' : 'false'}
              >
                <option value='user'>User</option>
                <option value='admin'>Admin</option>
                <option value='moderator'>Moderator</option>
              </select>
              {errors.role && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Terms Checkbox */}
            <div>
              <label className='flex items-start gap-2'>
                <input
                  type='checkbox'
                  {...register('agreeToTerms')}
                  className='mt-1'
                  aria-invalid={errors.agreeToTerms ? 'true' : 'false'}
                />
                <span className='text-sm'>
                  I agree to the terms and conditions *
                </span>
              </label>
              {errors.agreeToTerms && (
                <p className='text-red-500 text-sm mt-1' role='alert'>
                  {errors.agreeToTerms.message}
                </p>
              )}
            </div>

            {/* Form Actions */}
            <div className='flex gap-4 pt-4'>
              <Button
                type='submit'
                disabled={isSubmitting || !isDirty}
                className='flex-1'
              >
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </Button>
              <Button type='button' variant='outline' onClick={handleReset}>
                Reset
              </Button>
            </div>

            {/* Form State Info */}
            <div className='text-xs text-muted-foreground space-y-1'>
              <p>Form state: {isDirty ? 'Modified' : 'Pristine'}</p>
              <p>Validation: {isValid ? 'Valid' : 'Invalid'}</p>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Submitted Data Display */}
      {submittedData && (
        <Card className='bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'>
          <CardHeader>
            <h3 className='text-lg font-semibold text-green-800 dark:text-green-200'>
              ✓ Form Submitted Successfully!
            </h3>
          </CardHeader>
          <CardContent>
            <pre className='text-sm overflow-auto max-h-64 bg-white dark:bg-gray-900 p-4 rounded-lg'>
              {JSON.stringify(
                {
                  ...submittedData,
                  password: '***hidden***',
                  confirmPassword: '***hidden***',
                },
                null,
                2
              )}
            </pre>
          </CardContent>
        </Card>
      )}

      {/* Interview Tips */}
      <Card className='bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'>
        <CardContent className='p-6'>
          <h3 className='font-semibold mb-3'>💡 Form Handling Interview Topics</h3>
          <div className='space-y-3 text-sm text-muted-foreground'>
            <div>
              <p className='font-semibold text-foreground mb-1'>1. Controlled vs Uncontrolled</p>
              <p>React Hook Form uses uncontrolled components (refs) for better performance</p>
            </div>
            <div>
              <p className='font-semibold text-foreground mb-1'>2. Schema Validation</p>
              <p>Zod provides type-safe validation with TypeScript integration</p>
            </div>
            <div>
              <p className='font-semibold text-foreground mb-1'>3. Accessibility</p>
              <p>Proper labels, ARIA attributes, and error announcements</p>
            </div>
            <div>
              <p className='font-semibold text-foreground mb-1'>4. Error Handling</p>
              <p>Field-level and form-level validation with clear error messages</p>
            </div>
            <div>
              <p className='font-semibold text-foreground mb-1'>5. Form State</p>
              <p>Track isDirty, isValid, isSubmitting for better UX</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
