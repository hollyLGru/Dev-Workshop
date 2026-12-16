'use client'

import { useState } from 'react'
import { useForm, Controller } from 'react-hook-form'
import { ErrorMessage } from '@hookform/error-message'
import { useDropzone } from 'react-dropzone'
import Select from 'react-select'
import toast from 'react-hot-toast'
import Button from '@/components/Button'
import Card from '@/components/Card'
import states from '@/constants/states'
import plans from '@/constants/plans'
import { validateSignup } from '@/utils/inputValidation'

const planLabels = Object.fromEntries(
  plans.map((plan) => [plan.value, plan.label])
)
const stateLabels = Object.fromEntries(
  states.map((state) => [state.value, state.label])
)

function FieldError({ name, errors }) {
  return (
    <ErrorMessage
      errors={errors}
      name={name}
      render={({ message }) => (
        <p className="mt-1 text-sm text-red-600">{message}</p>
      )}
    />
  )
}

export default function SignupForm() {
  const [result, setResult] = useState(null)
  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      address: '',
      state: null,
      plan: null,
      notes: '',
      attachmentName: '',
    },
    resolver: async (values) => {
      const { errors: fieldErrors, value } = validateSignup({
        name: values.name,
        email: values.email,
        address: values.address,
        state: values.state?.value || '',
        plan: values.plan?.value || '',
        notes: values.notes,
        attachmentName: values.attachmentName,
      })
      const entries = Object.entries(fieldErrors)
      if (entries.length) {
        return {
          values: {},
          errors: Object.fromEntries(
            entries.map(([key, message]) => [
              key,
              { type: 'validate', message },
            ])
          ),
        }
      }
      return { values: { ...values, ...value }, errors: {} }
    },
  })

  const attachmentName = watch('attachmentName')
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    multiple: false,
    maxFiles: 1,
    maxSize: 5_000_000,
    onDrop: (accepted) => {
      const file = accepted[0]
      setValue('attachmentName', file ? file.name : '', {
        shouldValidate: true,
      })
    },
  })

  async function onSubmit(values) {
    setResult(null)
    const response = await fetch('/api/signups', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        address: values.address,
        state: values.state,
        plan: values.plan,
        notes: values.notes,
        attachmentName: values.attachmentName,
      }),
    })
    const body = await response.json()
    if (!response.ok) {
      toast.error(body.error || 'Signup could not be checked.')
      return
    }
    setResult(body.data)
    toast.success('Signup checked')
  }

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700"
          >
            Full name
          </label>
          <input
            id="name"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            {...register('name')}
          />
          <FieldError name="name" errors={errors} />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            {...register('email')}
          />
          <FieldError name="email" errors={errors} />
        </div>

        <div>
          <label
            htmlFor="address"
            className="block text-sm font-medium text-gray-700"
          >
            Service address
          </label>
          <input
            id="address"
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            {...register('address')}
          />
          <FieldError name="address" errors={errors} />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="state"
              className="block text-sm font-medium text-gray-700"
            >
              State
            </label>
            <Controller
              name="state"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  inputId="state"
                  instanceId="signup-state"
                  options={states}
                  placeholder="State"
                  className="mt-1"
                  classNamePrefix="workshop-select"
                />
              )}
            />
            <FieldError name="state" errors={errors} />
          </div>
          <div>
            <label
              htmlFor="plan"
              className="block text-sm font-medium text-gray-700"
            >
              Plan
            </label>
            <Controller
              name="plan"
              control={control}
              render={({ field }) => (
                <Select
                  {...field}
                  inputId="plan"
                  instanceId="signup-plan"
                  options={plans}
                  placeholder="Plan"
                  className="mt-1"
                  classNamePrefix="workshop-select"
                />
              )}
            />
            <FieldError name="plan" errors={errors} />
          </div>
        </div>

        <div>
          <label
            htmlFor="notes"
            className="block text-sm font-medium text-gray-700"
          >
            Notes
          </label>
          <textarea
            id="notes"
            rows={3}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            {...register('notes')}
          />
          <FieldError name="notes" errors={errors} />
        </div>

        <div>
          <p className="block text-sm font-medium text-gray-700">
            Utility bill
          </p>
          <div
            {...getRootProps()}
            className={`mt-1 cursor-pointer rounded-md border border-dashed px-4 py-6 text-center text-sm ${
              isDragActive
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 text-gray-600'
            }`}
          >
            <input {...getInputProps()} />
            {attachmentName
              ? attachmentName
              : 'Drop a file here, or click to choose one. Only the name is sent.'}
          </div>
          <FieldError name="attachmentName" errors={errors} />
        </div>

        <Button type="submit" color="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Checking...' : 'Check signup'}
        </Button>
      </form>

      {result ? (
        <Card classes="mt-6">
          <p className="text-sm font-medium text-gray-900">Checked signup</p>
          <p className="mt-1 text-sm text-gray-600">
            This came back on your request. It was not added to the sample list,
            and it is not stored.
          </p>
          <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-gray-500">Name</dt>
              <dd className="text-gray-900">{result.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="text-gray-900">{result.email}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Address</dt>
              <dd className="text-gray-900">
                {result.address}, {stateLabels[result.state] || result.state}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Plan</dt>
              <dd className="text-gray-900">
                {planLabels[result.plan] || result.plan}
              </dd>
            </div>
          </dl>
        </Card>
      ) : null}
    </div>
  )
}
