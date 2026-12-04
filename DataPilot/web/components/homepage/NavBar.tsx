
import Image from "next/image";
import icon from "@/assets/icon.png";
import Link from "next/link";

export default function NavBar() {
    return (
        <nav className="fixed top-0 z-50 w-full bg-[#080E20]/95 backdrop-blur-xl">
            <div className="mx-auto flex h-[70px] max-w-[1440px] items-center justify-between px-8 lg:px-12">
                <Link href='/'>
                <div className="flex items-center gap-2">
                    <div className="relative h-10 w-10 shrink-0">
                        <Image
                            src={icon}
                            alt="DataPilot"
                            fill
                            priority
                            className="object-contain"
                            sizes="40px"
                        />
                    </div>

                    <h1 className="text-[22px] font-bold tracking-tight text-white">
                        DataPilot
                    </h1>
                </div>
                </Link>

                <div className="hidden items-center gap-9 md:flex">
                    {["Product", "Features", "How it Works", "Pricing"].map(
                        (item) => (
                            <button
                                key={item}
                                className="text-[14px] font-medium text-[#94A3B8] transition-colors duration-200 hover:text-[#FFFFFF]"
                            >
                                {item}
                            </button>
                        )
                    )}
                </div>

                <div className="flex items-center gap-3">
                    <Link href='/auth/login'>
                        <button className="rounded-lg px-4 py-2.5 text-[14px] font-medium text-slate-300 transition-colors hover:text-white">
                            Login
                        </button>
                    </Link>
                    <Link href='/auth/register'>
                        <button className="rounded-lg bg-[#2563EB] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:bg-blue-500 active:scale-[0.97]">
                            Get Started
                        </button>
                    </Link>
                </div>

            </div>
        </nav>
    );
}
