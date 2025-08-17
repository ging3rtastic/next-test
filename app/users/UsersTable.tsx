import Link             from 'next/link';
import React            from 'react'

import { sort }         from 'fast-sort';



interface User {
    id    : number;
    name  : string;
    email : string;
}


interface Props {
    sortOrder : string;
}


const UsersTable = async ({ sortOrder } : Props) => {

    const users: User[] = await fetch('https://jsonplaceholder.typicode.com/users',)
                                .then(response => response.json())

    const sorted_users = sort(users).asc(
        sortOrder === 'email' 
        ? user => user.email 
        : user => user.name
    );

  return (
     <table className='table'>
        <thead>
            <tr>
                <th>ID</th>
                <th><Link href='/users?sortOrder=name'>Name</Link></th>
                <th><Link href='/users?sortOrder=email'>Email</Link></th>
            </tr>
        </thead>
        <tbody>

            {sorted_users.map(user => (
                <tr className='table-row text-left p-1' key={user.id}>
                    <th><Link href={`/users/${user.id}`}>{user.id}</Link></th>
                    <th>{user.name}</th>
                    <th>{user.email}</th>
                </tr>
            ))}

        </tbody>
    </table>
  )
}

export default UsersTable