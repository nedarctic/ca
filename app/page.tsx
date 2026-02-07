import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { TiStarFullOutline } from "react-icons/ti";
import { FaTripadvisor } from "react-icons/fa";
import Image from "next/image";
import { social_items } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center bg-white dark:bg-black">

      {/* landing page section */}
      <section id="hero" className="relative flex flex-col w-full items-center justify-center min-h-screen overflow-hidden">

        {/* background gif */}
        <div className="absolute inset-0">
          <Image
            src="/gifs/big cats hunting zebra.gif"
            alt="Animals leaping in the savannah Wild"
            className="object-cover"
            fill
          />
        </div>

        {/* dark overlay */}
        <div className="absolute inset-0 bg-black/40 z-10" />

        {/* landing page main content */}
        <div className="flex flex-col justify-center items-center flex-1 text-center space-y-5 mb-20 z-20">
          <p className="text-6xl font-extrabold text-white">Welcome to <span className="text-[#FAD039]">Cedro Adventures</span></p>
          <p className="font-normal text-lg text-white">Experience the Magic of Africa with Cedro Adventures</p>

          <Link href={'/tours'} className="bg-[#FAD039] text-lg px-10 py-3 text-black flex items-center justify-center space-x-2 font-medium">Explore Tours <FaArrowRightLong className="ml-2 w-8 h-4" /></Link>
        </div>

        {/* landing page bottom details */}
        <div className="flex items-center justify-between place-self-end w-full px-20 pb-8 z-20">

          {/* online rating */}
          <Link href="https://www.tripadvisor.com/Attraction_Review-g294207-d32985892-Reviews-Cedro_Adventures-Nairobi.html" target="_blank" className="flex items-center space-x-2">
            <div className="flex space-x-1 text-white"><FaTripadvisor className="text-yellow-400 w-6 h-6 mr-2" />TripAdvisor</div>
            <div className="flex items-center">
              <TiStarFullOutline className="text-yellow-400 w-6 h-6" />
              <TiStarFullOutline className="text-yellow-400 w-6 h-6" />
              <TiStarFullOutline className="text-yellow-400 w-6 h-6" />
              <TiStarFullOutline className="text-yellow-400 w-6 h-6" />
              <TiStarFullOutline className="text-yellow-400 w-6 h-6" />
            </div>
          </Link>

          {/* marketing statement */}
          <p className="text-md text-white">10 years of crafting adventures</p>

          {/* follow us on social media */}
          <div className="flex items-center space-x-2">
            <p className="font-normal text-white">Follow us:</p>
            <div className="flex space-x-2">
              {social_items.map((item) => (
                <Link key={item.label} href={item.href} className="flex items-center text-gray-700 hover:text-white">{<item.logo className="w-6 h-6 text-white" />}</Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* what we offer section */}
      <section></section>

      {/* popular tours section */}
      <section></section>

      {/* what our clients say section */}
      <section></section>

      {/* our travel stories section */}
      <section></section>

    </main>
  );
}
