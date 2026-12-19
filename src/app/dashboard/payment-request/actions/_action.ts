
import { cookies } from 'next/headers'

export const InquirePaymentStatus = async (transactionId: string) => {

    const url = process.env.NEXT_PUBLIC_API_URL as string
    const token = (await cookies()).get('access_token')?.value
    try {
        const res = await fetch(`${url}payment/inquire-transaction`, {
            method: 'POST',
            cache: 'no-store',
            headers: {
                Accept: 'application/json',
                'Content-Type': 'application/json',
                Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ transaction_id: transactionId }),
        })
        const data = await res.json()
        return data
    } catch (error) {
        console.error("payment inquiry failed", error)
        return { status: false, message: 'Could not reach the server to confirm your payment' }
    }
}
