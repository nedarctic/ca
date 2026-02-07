import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";
import { TiStarFullOutline } from "react-icons/ti";
import { FaTripadvisor } from "react-icons/fa";
import { GrSchedulePlay } from "react-icons/gr";
import { TbArrowGuideFilled } from "react-icons/tb";
import { MdOutlineLocalHotel } from "react-icons/md";
import { MdOutlineGroups2 } from "react-icons/md";
import Image from "next/image";
import { social_items } from "@/lib/data";
import { OfferCard } from "@/components/offer-card";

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
      <section className="flex flex-col items-center justify-center min-h-screen w-full bg-white/30 py-40">

        {/* intro text */}
        <p className="font-normal text-3xl text-black border border-black py-16 px-32 w-3/4">
          At Cedro Adventures, we believe that travel is more than just visiting new places, it's about embarking on transformative journeys, creating lasting memories, and forging meaningful connections with the world around us.
        </p>

        {/* what we offer headline */}
        <div className="flex items-center justify-center space-x-4 w-full mt-40"><hr className="border-2 border-yellow-400 w-1/3" /> <p className="font-bold text-black text-4xl">What We Offer</p><hr className="border-2 border-yellow-400 w-1/3" /></div>

        {/* offer cards */}
        <div className="flex flex-col items-center justify-center mt-20 space-y-16">
          <OfferCard image_right={true} Logo={GrSchedulePlay} title={"Expertly Crafted Itineraries"} description={"Our team of travel experts meticulously designs each itinerary to showcase the best of Africa, combining must-see landmarks with hidden gems and authentic experiences."} image={"/offers/offer1.jpg"} />
          <OfferCard image_right={false} Logo={TbArrowGuideFilled} title={"Local Insights and Guides"} description={"Venture tours are led by knowledgeable local guides who provide insider insights, historical context, and personal anecdotes, enriching your travel experience and fostering meaningful connections."} image={"/offers/offer2.jpg"} />
          <OfferCard image_right={true} Logo={MdOutlineLocalHotel} title={"Comfortable Accommodations"} description={"Relax and recharge in carefully selected accommodations ranging from boutique hotels to charming bed and breakfasts, all chosen for their comfort, convenience, and local charm."} image={"/offers/offer3.jpg"} />
          <OfferCard image_right={false} Logo={MdOutlineGroups2} title={"Small Group Experiences"} description={"Enjoy intimate group sizes that allow for personalized attention and flexibility, ensuring you can immerse yourself fully in each destination without feeling rushed or overcrowded."} image={"/offers/offer4.jpg"} />
        </div>

      </section>

      {/* popular tours section */}
      <section></section>

      {/* what our clients say section */}
      <section></section>

      {/* our travel stories section */}
      <section></section>

    </main>
  );
}
