import React from 'react'

interface Props {

    params : Promise<{
        slug : string[];
    }>;

    searchParams : Promise<{
        sortOrder : string
    }>;
}

const ProductsPage = async ({params, searchParams} : Props) => {
  
    const { slug }      = await params;
    const { sortOrder } = await searchParams; // Awaiting params and searchParams since React 15 all API routes are async

    return (
    <div>ProductsPage {slug} {sortOrder}</div>
  )
}

export default ProductsPage