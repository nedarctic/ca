import Link from 'next/link';
import Image from 'next/image';

export default function Header() {

    // header items
    const headerItems = [
        { label: 'Tours', href: '/tours' },
        { label: 'Destinations', href: '/destinations' },
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Contact', href: '/contact' },
    ];

    return (
        <header className="bg-black text-white">
            <div className="flex items-center h-15 px-6">

                {/* logo - to place here */}
                <div className="flex w-1/3 justify-start">
                    <Image src="/logos/cedroadventureslogo.svg" alt="Cedro Adventures Logo" width={40} height={40} />
                </div>

                {/* header items map */}
                <div className="flex w-1/3 justify-center">
                    <ul className="flex space-x-5">
                        {headerItems.map((item) => (
                            <li key={item.label}>
                                <Link href={item.href} className="hover:text-[#FAD039] transition-colors duration-200 text-md">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* book a tour button - to place here */}
                <div className="flex w-1/3 justify-end">
                    <Link href={'/book'} className="border border-white text-md px-10 py-2 text-white">Book a tour</Link>
                </div>

            </div>
        </header>
    );
}