"use client"

import React, { useState }                from 'react'
import {CldUploadWidget, CldImage}    from 'next-cloudinary'
import { sources } from 'next/dist/compiled/webpack/webpack';

interface ClouidinarySuccessResponse {
    public_id: string;
}

const UploadPage = () => {

    const [publicId, setPublicId] = useState('');
  return (
    <>
        {publicId && 
         <CldImage alt="" src={publicId} width={300} height={180}/>
        }

        <CldUploadWidget
            uploadPreset="testing"
            options={{
                sources : ['local']
            }}
            onSuccess={(result) => {
                const info = result.info as ClouidinarySuccessResponse;
                setPublicId(info.public_id);
            }
            }
                
        >
            {({open}) => (
                <button
                    className="bg-blue-500 text-white p-2 rounded"
                    onClick={() => open?.()}
                >
                    Upload Image
                </button>
            )}
        </CldUploadWidget>
    </>
  )
}

export default UploadPage