import Link             from 'next/link';
import { notFound }     from 'next/navigation';
import React            from 'react'

interface Props {
    params : Promise<{
        user_id : string;
    }>;
}

const UserDetails = async ({params} : Props) => {

    const { user_id } = await params; // This has to be awaited since React 15 all API routes are async see https://nextjs.org/docs/messages/sync-dynamic-apis

  return (
    <>
        <div>UserDetails {user_id}</div>
        <div className='flex flex-row gap-4'>
            <Link href={`/users/${user_id}/photos/1`}>
                View Photo 1    
            </Link>
            <Link href={`/users/${user_id}/photos/2`}>       
                View Photo 2
            </Link>
            <Link href={`/users/${user_id}/photos/3`}>
                View Photo 3        
            </Link>
        </div>
    </>
  )
}

export default UserDetails