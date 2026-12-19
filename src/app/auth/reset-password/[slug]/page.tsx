import ResetPasswordForm from '@/app/components/ResetPasswordForm'
import React from 'react'

const ResetPassword = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const getMail = params.slug

  return (
    <div>
      <ResetPasswordForm getMail={getMail} />
    </div>
  )
}

export default ResetPassword
