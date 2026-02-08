import { PopularTourCard } from "@/components/popular-tour-card";
import { SectionHeadline } from "@/components/section-headline";
import { Search } from "@/components/search";
import { Filters } from "@/components/filters";

export default function ToursPage() {
    return (
        <main className="flex flex-col justify-center items-center py-24 bg-white/30">

            {/* page title headline */}
            <SectionHeadline title={"All tours"} color={"black"} />

            {/* search component */}
            <Search />

            {/* filters */}
            <div className="px-20 mt-20 self-start">
                <Filters filters={["Kenya", "Tanzania", "Rwanda", "Zanzibar"]} />
            </div>

            {/* grid containing tour cards */}
            <div className="flex flex-col justify-center items-center mt-20">
                <div className="grid grid-cols-2 gap-10">
                    <PopularTourCard title={"4-Days Maasai Mara Kenyan Safari"} destination={"Kenya"} duration={"4 Days / 3 Nights"} dates={"Anytime"} price={"From USD $1,371.00"} image={"/popular-tours/maasai-mara.jpg"} group_size={"Max 16 People"} special_offer={true} link="https://cedroadventures.safarioffice.app/tour-7d077049318df-98e3bba/online" />
                    <PopularTourCard title={"3-day Kenyan wildlife Safari"} destination={"Kenya"} duration={"3 Days / 2 Nights"} dates={"Anytime"} price={"From: USD $1,059.00"} image={"/popular-tours/amboseli.jpg"} group_size={"Max 20 People"} link="https://cedroadventures.safarioffice.app/tour-1548196002e2d-ae6e84269f6d/online" />
                    <PopularTourCard title={"Kenya Luxury Safari Experience"} destination={"Kenya"} duration={"6 Days / 5 Nights"} dates={"Anytime"} price={"From: USD $3,290.00"} image={"/popular-tours/kenya-luxury.jpg"} group_size={"Max 16 People"} link="https://cedroadventures.safarioffice.app/tour-70c7947218e92-33ce/online" />
                </div>
            </div>

        </main>
    );
}