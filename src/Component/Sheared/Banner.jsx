import Image from "next/image";
import Link from "next/link";
import BannerImage from '../../../public/assets/Banner.jpg';

export default function Banner() {
    return (
        <section className="w-full bg-[#b3b0b5]">
            <div className="relative mx-auto w-full max-w-[1920px]">
                <section className="relative left-1/2 w-screen -translate-x-1/2 bg-[#b3b0b5]">
                    <Image
                        src={BannerImage}
                        alt="Al-Habib Jewellers - Since 1999"
                        width={2560}
                        height={950}
                        priority
                        sizes="100vw"
                        className="h-auto w-full"
                    />
                </section>

                {/* Desktop: banner-er opor button (logo-r niche faka jaigai) */}
                <div className="absolute bottom-[12%] left-[9%] hidden md:block">
                    <Link
                        href="/all-product"
                        className="rounded-full bg-[#5a0f0f] px-6 py-2.5 text-sm font-medium text-white shadow-lg transition hover:bg-[#7a1616] lg:px-8 lg:py-3 lg:text-base"
                    >
                        Shop Now
                    </Link>
                </div>
            </div>

            {/* Mobile: banner-er niche button */}
            <div className="flex justify-center py-4 md:hidden">
                <Link
                    href="/all-product"
                    className="rounded-full bg-[#5a0f0f] px-8 py-2.5 text-sm font-medium text-white shadow-md"
                >
                    Shop Now
                </Link>
            </div>
        </section>
    );
}