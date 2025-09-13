"use client"
import { useAuth } from '../../context/AuthContext'
import Image from 'next/image'
import React, { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

function Login() {
    const { currentUser } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (currentUser) {
            router.push("/");
        }
    }, [currentUser, router])

    return (
        <div className='min-h-screen flex flex-col justify-center items-center bg-gradient-to-r from-blue-400 to-purple-500 p-4'>
            <div className='bg-white rounded-lg shadow-2xl p-8 max-w-md w-full'>
                <div className='flex flex-col items-center mb-8'>
                    <Image src='/logo.png' alt='logo' width={120} height={120} className='mb-4' />
                    <h1 className='text-3xl font-bold text-gray-800 mb-2 text-center'>Welcome to Yàkóyò</h1>
                    <p className='text-gray-600 text-center'>Discover amazing restaurants in your area!</p>
                </div>

                <div className='space-y-4'>
                    <Link
                        href="/SignIn"
                        className='w-full bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm px-5 py-3 text-center inline-flex items-center justify-center transition-all duration-300 ease-in-out shadow hover:shadow-lg'
                    >
                        Sign In
                    </Link>

                    <Link
                        href="/SignUp"
                        className='w-full bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg text-sm px-5 py-3 text-center inline-flex items-center justify-center transition-all duration-300 ease-in-out shadow hover:shadow-lg'
                    >
                        Create Account
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default Login