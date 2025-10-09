import Link from 'next/link'
import React from 'react'

const AuthLinks = () => {

    const state = "unauthenticated"
  return (
    <div className='auth-links flex flex-col gap-4 md:flex-row'>
      { state === "authenticated" ? (
            <Link href="/login">Login</Link>
      ) : (
        <>      
        <Link href="/write">Write</Link>
        <span className='cursor-pointer'>Logout</span>
        </>
      )}
    </div>
  )
}

export default AuthLinks
