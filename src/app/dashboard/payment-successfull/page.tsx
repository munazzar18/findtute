import React, { Suspense } from 'react'
import Link from 'next/link'
import { InquirePaymentStatus } from '../payment-request/actions/_action'
import Loader from '@/app/components/Loader'

const PaymentResult = async ({ transactionId }: { transactionId?: string }) => {
  const res = transactionId
    ? await InquirePaymentStatus(transactionId)
    : { status: false, message: 'Missing transaction reference' }

  // Only claim success when the server has confirmed the payment with the gateway.
  if (!res || res.status !== true) {
    return (
      <div className="w-full max-w-4xl p-12 mx-4 text-center bg-white shadow-lg rounded-md">
        <h1 className="mb-6 text-3xl font-extrabold text-amber-600">
          We could not confirm your payment yet
        </h1>
        <p className="mb-4 text-lg text-gray-700">{res?.message}</p>
        <p className="mb-8 text-lg text-gray-700">
          If money was deducted from your account, please contact us with your
          transaction reference{transactionId ? `: ${transactionId}` : ''} and we
          will activate your listing.
        </p>
        <Link
          href="mailto:info@findtute.com"
          className="inline-block mt-2 text-xl font-medium text-blue-600 hover:text-blue-800"
        >
          info@findtute.com
        </Link>
        <div className="mt-12">
          <Link
            href="/dashboard"
            className="inline-block px-5 py-3 text-lg font-semibold text-white bg-green-400 rounded-sm hover:bg-green-600"
          >
            Return to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full max-w-4xl p-12 mx-4 text-center transition-all transform bg-white shadow-lg rounded-md hover:shadow-xl">
      {/* Success Icon */}
      <div className="flex items-center justify-center w-24 h-24 mx-auto mb-8 bg-green-100 rounded-full">
        <svg
          className="w-12 h-12 text-green-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M5 13l4 4L19 7"
          />
        </svg>
      </div>

      {/* Main Content */}
      <h1 className="mb-6 text-4xl font-extrabold text-green-600">
        Payment Successful!
      </h1>

      <p className="mb-8 text-xl text-gray-700">Thank you for your purchase.</p>

      <div className="p-6 mb-8 rounded-lg bg-blue-50">
        <p className="text-lg font-medium text-blue-700">
          Your application is created Successfully -
          <span className="underline ml-2">
            <Link href="/dashboard/application">click here</Link>
          </span>
        </p>
      </div>

      {/* Contact Information */}
      <div className="pt-8 mt-8 border-t border-gray-100">
        <p className="text-lg text-gray-700">Have questions? Contact us at:</p>
        <Link
          href="mailto:info@findtute.com"
          className="inline-block mt-2 text-xl font-medium text-blue-600 transition-colors duration-200 hover:text-blue-800"
        >
          info@findtute.com
        </Link>
      </div>

      {/* Back to Home Button */}
      <div className="mt-12">
        <Link
          href="/dashboard"
          className="inline-block px-5 py-3 text-lg font-semibold text-white transition-colors duration-200 bg-green-400 rounded-sm hover:bg-green-600"
        >
          Return to Dashboard
        </Link>
      </div>
    </div>
  )
}

const PaymentSuccess = async (
  props: {
    searchParams: Promise<Record<string, string | string[] | undefined>>
  }
) => {
  const searchParams = await props.searchParams;
  // The redirect URL we send to Swich uses "customerTransactionid"; accept either casing,
  // and the first value if the parameter is repeated.
  const raw =
    searchParams.customerTransactionId ?? searchParams.customerTransactionid
  const transactionId = Array.isArray(raw) ? raw[0] : raw

  return (
    <div className="flex items-center justify-center min-h-screen">
      <Suspense fallback={<Loader />}>
        <PaymentResult transactionId={transactionId} />
      </Suspense>
    </div>
  )
}

export default PaymentSuccess
