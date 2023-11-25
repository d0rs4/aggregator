import Image from "next/image";
import { getServerSession } from "next-auth";
import { options } from "./api/auth/[...nextauth]/options";
export default async function Home() {
  const session = await getServerSession(options);
  console.log(session);
  return (
    <>
      <div className="container mx-auto px-4">
        <h1>Hello word</h1>
        <p>This is a content to make our page longer</p>
        <div className="w-full h-screen bg-green-300"></div>
        <p>Lorem Ipsum is simply dummy text ...</p>
        {session?.user ? <div> {session?.user.name}</div> : null}
      </div>
    </>
  );
}
