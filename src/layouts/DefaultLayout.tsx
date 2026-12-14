import { Outlet } from "react-router"
import GlobalLoader from "@/components/GlobalLoader"
import NavBar from "@/components/NavBar"
import SideMenu from "@/components/SideMenu"

export default function DefaultLayout() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <NavBar />
      <div className="flex">
        <SideMenu />
        <main className="min-w-0 flex-1 px-4 py-6">
          <Outlet />
        </main>
      </div>
      <GlobalLoader />
    </div>
  )
}
