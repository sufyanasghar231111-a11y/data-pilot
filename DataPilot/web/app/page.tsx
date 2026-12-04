import Body from "@/components/homepage/Body";
import Detail from "@/components/homepage/Detail";
import NavBar from "@/components/homepage/NavBar";
import GetCurrentUser from "@/libs/auth/getCurrentUser";

export const instant = false
export default async function Home() {
  await GetCurrentUser();
  return (
    <div className="w-full h-screen">
      <NavBar />
      <Body />
      <Detail />
    </div>
  );
}
