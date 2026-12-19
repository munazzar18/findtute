"use server"
import { cookies } from "next/headers";

const url = process.env.NEXT_PUBLIC_API_URL as string

// Read the token per request: at module level it would be captured once and reused
// for every later caller.
const getToken = async () => {
    const token = (await cookies()).get('access_token')?.value
    if (!token) {
        throw new Error('Token not found')
    }
    return token
}


export const CreateGradeAction = async (formData: FormData) => {
    const grade = formData.get('grade')
    const res = await fetch(`${url}grade`, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${await getToken()}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ grade }),
    })
    const data = await res.json()
    return data
}

export const DeleteGradeAction = async (id: string) => {
    const res = await fetch(`${url}grade/id/${id}`, {
        method: 'DELETE',
        headers: {
            Authorization: `Bearer ${await getToken()}`,
            'Content-Type': 'application/json',
        },
    })
    const data = await res.json()
    return data
}


export const EditGradeAction = async (id: string, formData: FormData) => {
    const res = await fetch(`${url}grade/${id}`, {
        method: 'PUT',
        headers: {
            Authorization: `Bearer ${await getToken()}`,
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...formData }),
    })
    const data = await res.json()
    return data
}

export const GetGradeByIdAction = async (id: string) => {
    const res = await fetch(`${url}grade/id/${id}`, {
        method: 'GET',
        headers: {
            Authorization: `Bearer ${await getToken()}`,
            'Content-Type': 'application/json',
        },
    })
    const data = await res.json()
    return data
}