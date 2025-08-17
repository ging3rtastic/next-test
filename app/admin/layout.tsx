import React from 'react'

interface Props {
    children : React.ReactNode;
}   

const AdminLayout = ({children} : Props) => {
  return (
    <div className='flex h-full p-0'>
        <aside className='bg-slate-200 p-5 mr-5 text-black h-full'>Admin Sidebar</aside>
        <div className='p-5'>{children}</div>
    </div>
  )
}

export default AdminLayout