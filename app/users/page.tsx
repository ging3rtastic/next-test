import React, { Suspense }          from 'react'
import Link                         from 'next/link';

import UsersTable                   from './UsersTable'
import SkeletonWithContent          from '../components/SkeletonWithContent';

interface Props {
    searchParams : Promise<{
        sortOrder : string;
    }>;
}

const UsersPage = async ({searchParams} : Props) => {

    const { sortOrder } = await searchParams; // Awaiting searchParams since React 15 all API routes are async
        
    return (
        <>
            <Link href="/users/create" className="btn btn-primary rounded">
                Create User   
            </Link>
            {/* <Suspense fallback={<SkeletonWithContent />}>
                <UsersTable sortOrder={sortOrder}/>
            </Suspense> */}
            <UsersTable sortOrder={sortOrder}/>
        </>

    )
}

export default UsersPage