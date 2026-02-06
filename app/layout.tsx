// app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";
import { Roboto } from "next/font/google";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Infinite Platforms",
  description: "Infinite Possibilities in Logistics & Digital Solutions",
};

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  variable: "--font-roboto",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${roboto.variable} scroll-smooth`}>
      <body className="bg-black antialiased text-white">
        {/* Navbar */}
        <nav className="fixed top-0 left-0 right-0 z-50 border border-white/30">
          <div className="flex h-[72px] w-full">

            {/* LEFT – SPLIT: MENU (WHITE) + LOGO (BLACK) */}
            <div className="flex">

              {/* MENU BLOCK (WHITE) */}
              <div className="w-[130px] bg-white flex items-center justify-center">
                <button className="flex items-center gap-2 text-sm font-medium text-black">
                  <span className="text-xl leading-none">☰</span>
                  Menu
                </button>
              </div>

              {/* LOGO BLOCK (BLACK) */}
              <div className="w-[130px] bg-black flex items-center justify-center">
                <Link href="/" className="flex items-center">
                  <Image
                    src="/images/logo.png"
                    alt="Infinite Logo"
                    width={120}
                    height={28}
                    priority
                    className="object-contain"
                  />
                </Link>
              </div>

            </div>

            {/* RIGHT – BLACK AREA */}
            <div className="flex-1 bg-black flex items-center px-10">

              {/* CENTER NAV */}
              <div className="hidden md:flex flex-1 justify-center gap-8 text-[15px] font-bold tracking-wide">
                <Link href="/about" className="text-white/80 hover:text-white">
                  About
                </Link>

                {/* SERVICES (SVG arrow) */}
                <button className="flex items-center gap-2 text-white/80 hover:text-white">
                  Services
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <Link href="/culture" className="text-white/80 hover:text-white">
                  Culture
                </Link>

                {/* MEDIA (SVG arrow) */}
                <button className="flex items-center gap-2 text-white/80 hover:text-white">
                  Media
                  <svg
                    width="10"
                    height="6"
                    viewBox="0 0 10 6"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>

                <Link href="/careers" className="text-white/80 hover:text-white">
                  Careers
                </Link>
              </div>

              {/* RIGHT ACTIONS */}
              <div className="flex items-center gap-5">
                <button className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center hover:border-white transition">
                  👏
                </button>

                <button className="bg-white text-black px-7 py-2.5 rounded-full text-sm font-medium transition duration-300 ease-in-out
    hover:bg-white/20 hover:text-white hover:backdrop-blur-sm hover:border hover:border-white/60">
  GET IN TOUCH
</button>



              </div>

            </div>
          </div>
        </nav>

        <main className="pt-[72px]">{children}</main>
      </body>
    </html>
  );
}
