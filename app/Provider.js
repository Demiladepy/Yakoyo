"use client"
import React from 'react'
import { AuthProvider } from '../context/AuthContext'

function Provider({children}) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  )
}

export default Provider