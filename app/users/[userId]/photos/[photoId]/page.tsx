import React from 'react'

interface Props {
    params : Promise<{
        userId  : string;
        photoId : string;
    }>;
}

const UserPhotoPage = async ({params} : Props) => {

  const { userId, photoId } = await params; // Awaiting params since React 15 all API routes are async

  return (
    <div>User ID: {userId} UserPhotoPage {photoId}</div>
  )
}

export default UserPhotoPage