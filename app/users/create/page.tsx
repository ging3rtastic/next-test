'use client';

import React              from 'react'

import { useRouter }      from 'next/navigation';

const UserCreate = () => {

  const router = useRouter();

  return (
    <>
      <button
        className="btn btn-primary rounded"
        onClick={() => {router.push('/users');}}
      >
        Create User
      </button>

    </>
  )
}

export default UserCreate