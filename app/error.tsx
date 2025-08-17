'use client'

import React from 'react'

interface Props {
    error : Error;
    reset : () => void;
}

const ErrorPage = async ({error, reset} : Props) => {

    const errorPage     = await error;
    const resetFunction = await reset;

    console.error('An error occurred:', errorPage);

  return (
    <>
        <div>An Error Has Occured</div>
        <button className='btn btn-primary' onClick={() => resetFunction()}>Retry</button>
    </>
  )
}

export default ErrorPage