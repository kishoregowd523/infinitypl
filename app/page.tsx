"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import {
  MdLocalShipping,
  MdHealthAndSafety,
  MdOutlineShoppingCart,
  MdAccountBalance,
  MdBusinessCenter,
  MdLightbulbOutline,
  MdRocketLaunch,
  MdAnalytics,
} from "react-icons/md";


export default function Home() {

  const expertiseList = [
  {
    title: "Logistics",
    desc: "We specialize in logistics solutions, leveraging data and digital platforms for customer experience excellence.",
    icon: MdLocalShipping,
  },
  {
    title: "Healthcare",
    desc: "Our healthcare expertise combines technical knowledge to develop life-saving products and solutions.",
    icon: MdHealthAndSafety,
  },
  {
    title: "E-Commerce",
    desc: "We focus on e-commerce logistics, crafting valuable tools and services for customers.",
    icon: MdOutlineShoppingCart,
  },
  {
    title: "Digital Government",
    desc: "We collaborate with governments to innovate citizen experiences and improve services.",
    icon: MdAccountBalance,
  },
  {
    title: "Consulting",
    desc: "Our consulting guides clients through digital transformation and disruptive idea execution.",
    icon: MdBusinessCenter,
  },
  {
    title: "Innovation",
    desc: "Infinite PI prioritizes innovation, cultivating start-up engagement for local market solutions.",
    icon: MdLightbulbOutline,
  },
  {
    title: "Venture Building",
    desc: "We create ventures for innovative-driven solutions, independently or in partnerships.",
    icon: MdRocketLaunch,
  },
  {
    title: "Data",
    desc: "Data-driven operations enable Infinite PI to advise clients and serve customers effectively.",
    icon: MdAnalytics,
  },
];



  
  // Ref for Infinite section
  const sectionRef = useRef<HTMLDivElement>(null);

  // Scroll progress based on section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Center text animation
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const textScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const textOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.85]);

  // Image parallax
  const leftImageY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const rightImageY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <div className="bg-black">
      {/* HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/bgimage.jpg"
            alt="Background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <h1 className="text-7xl font-bold text-white mb-6 leading-tight">
            Infinite Platforms <br /> for Logistics
          </h1>

          <p className="text-xl text-gray-200 mb-12 max-w-4xl mx-auto">
            A joint venture between SPL and RAI Digital – on a mission to disrupt
            digital logistics globally.
          </p>

          <div className="flex justify-center">
            <Image
              src="/images/Infinity Loading.gif"
              alt="Infinite animation"
              width={260}
              height={140}
              unoptimized
            />
          </div>
        </div>
      </section>

      {/* INFINITE POSSIBILITIES SECTION */}
      <section
        ref={sectionRef}
        className="relative py-32 px-6 bg-[#f6f5f2] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto relative h-[700px]">

          {/* LEFT IMAGES */}
          <div className="hidden lg:block">
            <motion.div
              style={{ y: leftImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute left-0 top-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image1.jpeg" alt="" width={400} height={300} />
            </motion.div>

            <motion.div
              style={{ y: leftImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute left-16 bottom-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image3.jpeg" alt="" width={400} height={300} />
            </motion.div>
          </div>

          {/* RIGHT IMAGES */}
          <div className="hidden lg:block">
            <motion.div
              style={{ y: rightImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute right-0 top-0 w-72 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image2.jpg" alt="" width={400} height={300} />
            </motion.div>

            <motion.div
              style={{ y: rightImageY }}
              whileHover={{ y: -10, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="absolute right-16 bottom-0 w-80 rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image src="/images/image4.jfif" alt="" width={400} height={300} />
            </motion.div>
          </div>

          {/* CENTER CONTENT */}
          <div className="relative z-10 flex items-center justify-center h-full">
            <motion.div
              style={{ y: textY, scale: textScale, opacity: textOpacity }}
              className="max-w-3xl text-center px-6"
            >
              <h2 className="text-6xl font-bold mb-8">
                <span className="text-orange-500">Infinite</span>{" "}
                <span className="text-black">Possibilities</span>
              </h2>

              <p className="text-xl text-gray-600 leading-relaxed mb-12">
                We work with leaders that wish to respond to market opportunities
                by delivering digitally enabled solutions and grow them into
                unicorn businesses.
              </p>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-orange-500 text-white
                           hover:bg-black px-10 py-4 rounded-full
                           font-medium transition-colors duration-300"
              >
                READ MORE →
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
    
       <section className="relative w-full h-[700px] overflow-hidden">
  {/* Background Video */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute top-0 left-0 w-full h-full object-cover"
    src="/images/bgvideo.mp4"
  />
  
<div className="absolute inset-0 bg-gradient-to-b from-red-200/40 via-red-100/20 to-transparent" />
<div className="absolute inset-0 bg-black/30" />

</section>

<section className="w-full py-16 px-12 bg-gray-50 text-black">
  <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-24 gap-y-12 items-center">
    {/* Item 1 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/1gif.gif"
        alt="Team Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">50+</h3>
        <p>Exceptional team members focused on making an impact</p>
      </div>
    </div>

    {/* Item 2 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/2gif.gif"
        alt="Countries Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">14+</h3>
        <p>Countries. Our multinational team with international and regional expertise for unparalleled results</p>
      </div>
    </div>

    {/* Item 3 */}
    <div className="flex items-center gap-6">
      <img
        src="/images/3gif.gif"
        alt="Gender Ratio Icon"
        className="w-20 h-20 flex-shrink-0"
      />
      <div>
        <h3 className="text-3xl font-extrabold mb-2">50:50</h3>
        <p>Female-to-male ratio within our delivery teams</p>
      </div>
    </div>
  </div>
</section>

{/* SERVICES SECTION */}
<section className="w-full py-32 bg-[#f6f5f2]">
  <div className="max-w-6xl mx-auto px-6 text-center">
    {/* Title */}
    <h2 className="text-6xl font-bold text-black mb-6">
      Services
    </h2>

    {/* Infinity Icon */}
    <div className="flex justify-center mb-8">
      <Image
        src="/images/bottomlogo.webp" // replace with your infinity image
        alt="Infinity Icon"
        width={80}
        height={40}
      />
    </div>

    {/* Description */}
    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
      Discover the enhanced services and abilities of Infinite PI that enable
      you to shape your future vision and transform it into reality.
    </p>
  </div>
</section>

{/* DIGITAL SECTION */}
<section className="relative w-full h-[600px] overflow-hidden">
  {/* Background Image */}
  <Image
    src="/images/digital.jpg" // 👉 mee bg image path
    alt="Digital Transformation"
    fill
    priority
    className="object-cover"
  />

  {/* Overlays */}
  <div className="absolute inset-0 bg-black/40" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />

  {/* Content */}
  <div
    className="relative z-10 h-full max-w-7xl mx-auto px-10
               flex flex-col md:flex-row
               items-start md:items-center
               justify-between"
  >
    {/* Left Title */}
    <h2 className="text-white text-4xl md:text-6xl font-bold mt-16 md:mt-0">
      Digital
    </h2>

    {/* Right Content */}
    <div className="max-w-lg text-white mt-10 md:mt-0">
      <p className="text-lg leading-relaxed opacity-90 mb-8">
        Transformation services leading to creation of new and disruptive
        digital-led business models. By working together with our clients, we
        disrupt their ecosystems by efficiently building digital and technology
        landscapes.
      </p>

      {/* Arrow Button */}
      <Link
        href="/digital"
        className="inline-flex items-center justify-center w-14 h-14
                   rounded-full bg-white text-black
                   hover:bg-orange-500 hover:text-white
                   transition-all duration-300"
      >
        →
      </Link>
    </div>
  </div>
</section>

{/* DIGITAL SECTION */}
<section className="relative w-full h-[600px] overflow-hidden">
  {/* Background Image */}
  <Image
    src="/images/ventures.jpg" // 👉 mee bg image path
    alt="Digital Transformation"
    fill
    priority
    className="object-cover"
  />

  {/* Overlays */}
  <div className="absolute inset-0 bg-black/40" />
  <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40" />

  {/* Content */}
  <div
    className="relative z-10 h-full max-w-7xl mx-auto px-10
               flex flex-col md:flex-row
               items-start md:items-center
               justify-between"
  >
    {/* Left Title */}
    <h2 className="text-white text-4xl md:text-6xl font-bold mt-16 md:mt-0">
      Ventures
    </h2>

    {/* Right Content */}
    <div className="max-w-lg text-white mt-10 md:mt-0">
      <p className="text-lg leading-relaxed opacity-90 mb-8">
        Go-to-market building and delivery of digital product and venture concepts. We innovate, design, build, and launch digital solutions and innovation-led ventures – each is carefully crafted and tested with end-users.

      </p>

      {/* Arrow Button */}
      <Link
        href="/digital"
        className="inline-flex items-center justify-center w-14 h-14
                   rounded-full bg-white text-black
                   hover:bg-orange-500 hover:text-white
                   transition-all duration-300"
      >
        →
      </Link>
    </div>
  </div>
</section>
       

       {/* AREAS OF EXPERTISE */}
<section className="bg-[#f6f5f2] py-32">
  <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-2 gap-24">

    {/* LEFT – STICKY CONTENT */}
    <div className="lg:sticky lg:top-32 h-fit">
      <h2 className="text-5xl font-bold mb-6">Areas of Expertise</h2>

      <p className="text-gray-600 leading-relaxed mb-10 max-w-md">
        At Infinite PI, we specialize in making a difference in industries that
        matter to you. Our team of experts has the solutions you need to thrive.
        We’re constantly expanding our horizons to create impact.
      </p>

      <Link
        href="/about#aoe"
        className="inline-flex items-center gap-2 text-sm uppercase tracking-wider
                   border-b border-black pb-1 hover:text-orange-500
                   hover:border-orange-500 transition-all"
      >
        Read More →
      </Link>
    </div>

    {/* RIGHT – SCROLLING LIST */}
    <div className="relative">
      {/* Vertical Line */}
      <div className="absolute left-[22px] top-0 h-full w-px bg-gray-300" />

      <div className="space-y-16">
        {expertiseList.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative flex gap-8"
          >
            {/* ICON CIRCLE */}
            <div className="relative z-10 flex items-center justify-center
                            w-11 h-11 rounded-full bg-orange-500 shrink-0">
              <div className="w-11 h-11 rounded-full bg-orange-500 flex items-center justify-center">
  <item.icon className="text-white text-xl" />
</div>
            </div>

            {/* CONTENT */}
            <div>
              <h3 className="text-lg font-semibold text-orange-600 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 max-w-md">
                {item.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>

  </div>
</section>
             
 <section className="w-full">
  <div className="grid grid-cols-1 lg:grid-cols-2">
    {/* LEFT IMAGE - FULL COVER */}
    <div className="relative h-[520px] lg:h-[700px]">
      <Image
        src="/images/bottomimage.jpeg"
        alt="Team"
        fill
        className="object-cover"
        priority
      />
    </div>

    {/* RIGHT CONTENT */}
    <div className="flex items-center justify-center bg-black h-[520px] lg:h-[700px]">
      <div className="text-center px-6">
        <h2 className="text-white text-3xl lg:text-4xl font-bold tracking-widest">
          READY TO ELEVATE YOUR
          <br />
          INNOVATION?
        </h2>
        <p className="text-gray-400 mt-4 text-lg">
          Reach out to our team.
        </p>

        <div className="mt-10">
          <Link href="/contact">
            <span className="inline-flex items-center justify-center w-12 h-12 rounded-full border border-white text-white hover:bg-white hover:text-black transition">
              →
            </span>
          </Link>
        </div>
      </div>
    </div>
  </div>
</section>
       
       {/* NEWSLETTER SECTION */}
<section className="w-full bg-orange-600 py-16 px-10">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">
    
    {/* Left Text */}
    <h3 className="text-white text-2xl md:text-3xl font-medium leading-snug">
      Subscribe to our newsletter and<br />
      keep in touch with us
    </h3>

    {/* Right Form */}
    <div className="relative w-full border border-white/40 p-2 flex items-center">
      <input
        type="email"
        placeholder="email@company.com"
        className="w-full bg-transparent outline-none text-white placeholder-white/70 px-4"
      />
      <button className="bg-white text-black px-6 py-3 flex items-center gap-2 font-medium hover:bg-black hover:text-white transition">
        SIGN UP →
      </button>
    </div>

  </div>
</section>

{/* FOOTER SECTION */}
<footer className="w-full bg-black text-white py-24 px-10">
  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">

    {/* LEFT BRAND */}
    <div>
      <h2 className="text-5xl font-light mb-6">∞pl</h2>
      <p className="text-gray-400 max-w-sm leading-relaxed">
        A Joint Venture Between SPL And RAI Digital – On A Mission To
        Disrupt Digital Logistics Globally.
      </p>
    </div>

    {/* CENTER NAV */}
    <div className="flex flex-wrap gap-6 text-sm items-center">
      {["Home","About","Services","Culture","Media","Careers","Contact Us"].map(
        (item, i) => (
          <span
            key={i}
            className="hover:text-orange-500 cursor-pointer transition"
          >
            {item}
          </span>
        )
      )}
    </div>

    {/* RIGHT INFO */}
    <div className="flex flex-col items-start lg:items-end gap-6">
      <span className="text-sm text-gray-400">
        INFO@INFINITEPI.COM
      </span>

      <button className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full hover:bg-orange-500 hover:text-white transition">
        LOCATION →
      </button>
    </div>

  </div>
</footer>




    </div>
  );
}
