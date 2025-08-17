import Image              from "next/image";
import Link               from "next/link";
import ProductCard        from "./components/ProductCard";

import { Providers, auth }      from "@/auth";

import bg_image from "@/public/images/background.jpg";


export default async function Home() {

  const session = await auth();

  console.log("Auth Session:", session);

  return (
    <div className="flex h-full flex-col gap-2 items-center justify-between p-24">
      
      <h1 className="text-4xl font-bold">Welcome {<span>{session?.user?.name}</span>}</h1>
      <Image
        src="https://bit.ly/react-cover"
        alt="Next.js Logo"
        fill
      />
      <Link href="/users"                      className="text-blue-500 hover:underline">Users</Link>
      <Link href="/products"                   className="text-blue-500 hover:underline">Products</Link>
      <Link href="/products/grocery"           className="text-blue-500 hover:underline">Groceries</Link>
      <Link href="/products/grocery/vegtables" className="text-blue-500 hover:underline">Groceries - Vegtables</Link>

      <ProductCard />
    </div>
  );
}
