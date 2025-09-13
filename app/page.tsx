"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function DojoPage() {
  const [loadingProgress, setLoadingProgress] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [showMain, setShowMain] = useState(false)
  const [currentPage, setCurrentPage] = useState("home")
  const [logoFlip, setLogoFlip] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsLoading(false)
            setTimeout(() => {
              setShowMain(true)
              setTimeout(() => setLogoFlip(true), 500)
            }, 500)
          }, 1000)
          return 100
        }
        return prev + 1
      })
    }, 30)

    return () => clearInterval(interval)
  }, [])

  const pages = ["home", "projects", "team", "we-are"]
  const pageLabels = {
    home: "Home",
    projects: "Projects",
    team: "Team",
    "we-are": "We Are",
  }

  const changePage = (newPage: string) => {
    if (newPage === currentPage) return

    const elements = document.querySelectorAll('[class*="animate-orbit-smooth"]')
    elements.forEach((el) => {
      el.style.animationPlayState = "running"
      el.style.animationDuration = "0.8s" // Moderate speed forward motion
    })

    setLogoFlip(true)

    setTimeout(() => {
      setCurrentPage(newPage)
      setTimeout(() => {
        elements.forEach((el) => {
          el.style.animationDuration = "" // Reset to CSS default slow speed
        })
        setLogoFlip(false)
      }, 600)
    }, 400)
  }

  const nextPage = () => {
    const currentIndex = pages.indexOf(currentPage)
    const nextIndex = (currentIndex + 1) % pages.length
    changePage(pages[nextIndex])
  }

  const prevPage = () => {
    const currentIndex = pages.indexOf(currentPage)
    const prevIndex = currentIndex === 0 ? pages.length - 1 : currentIndex - 1
    changePage(pages[prevIndex])
  }

  const getPageColor = () => {
    switch (currentPage) {
      case "projects":
        return "green"
      case "team":
        return "blue"
      case "we-are":
        return "red"
      default:
        return "gray"
    }
  }

  const getBackgroundGradient = () => {
    switch (currentPage) {
      case "projects":
        return "bg-gradient-to-br from-gray-50 via-green-50/30 to-gray-100"
      case "team":
        return "bg-gradient-to-br from-gray-50 via-blue-50/30 to-gray-100"
      case "we-are":
        return "bg-gradient-to-br from-gray-50 via-red-50/30 to-gray-100"
      default:
        return "bg-gradient-to-br from-gray-50 via-gray-100/50 to-gray-100"
    }
  }

  const handleLogoHover = () => {
    setLogoFlip(true)
    setTimeout(() => setLogoFlip(false), 600)
  }

  const handleLogoClick = () => {
    setLogoFlip(true)
    setTimeout(() => setLogoFlip(false), 600)
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black text-white overflow-hidden relative flex items-center justify-center">
        <div className="relative">
          <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex flex-col items-center justify-center relative">
            {/* Outer dotted circle */}
            <div className="absolute inset-0 rounded-full border-2 border-dotted border-white/30 animate-spin-slow"></div>

            {/* Progress circle */}
            <div className="absolute inset-4 rounded-full border-2 border-white/20">
              <div
                className="absolute inset-0 rounded-full border-2 border-white transition-all duration-100"
                style={{
                  clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos(((loadingProgress * 3.6 - 90) * Math.PI) / 180)}% ${50 + 50 * Math.sin(((loadingProgress * 3.6 - 90) * Math.PI) / 180)}%, 50% 50%)`,
                }}
              ></div>
            </div>

            {/* Filling dots around the circle */}
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180
              const radius = 120
              const x = Math.cos(angle) * radius
              const y = Math.sin(angle) * radius
              const isActive = loadingProgress >= (i + 1) * 8.33

              return (
                <div
                  key={i}
                  className={`absolute w-3 h-3 rounded-full transition-all duration-300 ${
                    isActive ? "bg-white scale-110" : "bg-white/30 scale-75"
                  }`}
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    left: "50%",
                    top: "50%",
                    marginLeft: "-6px",
                    marginTop: "-6px",
                  }}
                />
              )
            })}

            {/* Center content */}
            <div className="text-center z-10">
              <h1 className="text-lg sm:text-xl font-light tracking-wider text-white/80 mb-4">Design Dojo</h1>
              <div className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4">{loadingProgress}%</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className={`min-h-screen text-gray-900 overflow-hidden relative transition-all duration-1000 ${getBackgroundGradient()}`}
    >
      <div className={`transition-all duration-1000 ${showMain ? "opacity-100" : "opacity-0"}`}>
        <div className="fixed top-6 sm:top-8 left-2 sm:left-4 right-2 sm:right-4 z-50">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-4 sm:px-6 py-6 sm:py-8 flex items-center justify-between shadow-lg">
            <div className="flex items-center">
              {currentPage === "team" ? (
                <Image
                  src="/mobile-wood.png"
                  alt="DESIGN DOJO"
                  width={120}
                  height={32}
                  className="opacity-90"
                  priority
                />
              ) : (
                <Image
                  src="/mobile-logo.png"
                  alt="DESIGN DOJO"
                  width={120}
                  height={32}
                  className="opacity-90"
                  priority
                />
              )}
            </div>
            <button className="w-5 h-5 sm:w-6 sm:h-6 flex flex-col justify-center space-y-0.5 sm:space-y-1">
              <div className="w-full h-0.5 bg-gray-600"></div>
              <div className="w-full h-0.5 bg-gray-600"></div>
              <div className="w-full h-0.5 bg-gray-600"></div>
            </button>
          </div>
        </div>

        <div className="fixed inset-0 flex items-center justify-center z-60 pointer-events-none">
          <div className={`transition-all duration-700 ${logoFlip ? "animate-flip" : ""}`}>
            {/* Mobile view - changes logo based on current section */}
            <div className="block sm:hidden">
              {currentPage === "team" ? (
                <Image
                  src="/WOOD.png"
                  alt="DESIGN DOJO"
                  width={450}
                  height={300}
                  className="opacity-95 drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer pointer-events-auto"
                  priority
                  onMouseEnter={handleLogoHover}
                  onClick={handleLogoClick}
                />
              ) : (
                <Image
                  src="/DJ.png"
                  alt="DESIGN DOJO"
                  width={450}
                  height={300}
                  className="opacity-95 drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer pointer-events-auto"
                  priority
                  onMouseEnter={handleLogoHover}
                  onClick={handleLogoClick}
                />
              )}
            </div>

            {/* Desktop view - changes logo based on current section */}
            <div className="hidden sm:block">
              {currentPage === "team" ? (
                <Image
                  src="/Desktop-wood.png"
                  alt="DESIGN DOJO"
                  width={900}
                  height={180}
                  className="opacity-95 md:w-[1000px] md:h-[200px] lg:w-[1100px] lg:h-[220px] xl:w-[1200px] xl:h-[240px] drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer pointer-events-auto"
                  priority
                  onMouseEnter={handleLogoHover}
                  onClick={handleLogoClick}
                />
              ) : (
                <Image
                  src="/pclogo.png"
                  alt="DESIGN DOJO"
                  width={900}
                  height={180}
                  className="opacity-95 md:w-[1000px] md:h-[200px] lg:w-[1100px] lg:h-[220px] xl:w-[1200px] xl:h-[240px] drop-shadow-2xl hover:scale-105 transition-transform duration-300 cursor-pointer pointer-events-auto"
                  priority
                  onMouseEnter={handleLogoHover}
                  onClick={handleLogoClick}
                />
              )}
            </div>
          </div>
        </div>

        {currentPage === "home" && (
          <>
            <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="absolute animate-orbit-smooth-1">
                <Image src="/element1.png" alt="" width={65} height={65} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-3">
                <Image src="/element3.png" alt="" width={75} height={75} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-5">
                <Image src="/element5.png" alt="" width={70} height={70} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-7">
                <Image src="/element7.png" alt="" width={67} height={67} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-9">
                <Image src="/element9.png" alt="" width={57} height={57} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-11">
                <Image src="/element11.png" alt="" width={67} height={67} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-13">
                <Image src="/element13.png" alt="" width={64} height={64} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-15">
                <Image src="/element8.png" alt="" width={90} height={90} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-17">
                <Image src="/element9.png" alt="" width={75} height={75} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-19">
                <Image src="/element1.png" alt="" width={82} height={82} className="opacity-85" />
              </div>
              {/* Additional duplicates for fuller ring */}
              <div className="absolute animate-orbit-smooth-21">
                <Image src="/element2.png" alt="" width={48} height={48} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-23">
                <Image src="/element4.png" alt="" width={58} height={58} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-25">
                <Image src="/element6.png" alt="" width={53} height={53} className="opacity-75" />
              </div>
            </div>

            <div className="fixed inset-0 flex items-center justify-center z-70 pointer-events-none">
              <div className="absolute animate-orbit-smooth-2">
                <Image src="/element2.png" alt="" width={55} height={55} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-4">
                <Image src="/element4.png" alt="" width={85} height={85} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-6">
                <Image src="/element6.png" alt="" width={62} height={62} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-8">
                <Image src="/element8.png" alt="" width={60} height={60} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-10">
                <Image src="/element10.png" alt="" width={72} height={72} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-12">
                <Image src="/element12.png" alt="" width={80} height={80} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-14">
                <Image src="/element2.png" alt="" width={40} height={40} className="opacity-70" />
              </div>
              <div className="absolute animate-orbit-smooth-16">
                <Image src="/element3.png" alt="" width={45} height={45} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-18">
                <Image src="/element5.png" alt="" width={37} height={37} className="opacity-70" />
              </div>
              <div className="absolute animate-orbit-smooth-20">
                <Image src="/element11.png" alt="" width={50} height={50} className="opacity-75" />
              </div>
              {/* Additional duplicates for fuller ring */}
              <div className="absolute animate-orbit-smooth-22">
                <Image src="/element7.png" alt="" width={61} height={61} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-24">
                <Image src="/element10.png" alt="" width={55} height={55} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-26">
                <Image src="/element12.png" alt="" width={68} height={68} className="opacity-85" />
              </div>
            </div>
          </>
        )}

        {currentPage === "projects" && (
          <>
            <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="absolute animate-orbit-smooth-1">
                <Image src="/project-element1.png" alt="" width={60} height={60} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-3">
                <Image src="/project-element3.png" alt="" width={55} height={55} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-5">
                <Image src="/project-element5.png" alt="" width={42} height={42} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-7">
                <Image src="/project-element7.png" alt="" width={37} height={37} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-9">
                <Image src="/project-element9.png" alt="" width={40} height={40} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-11">
                <Image src="/project-element3.png" alt="" width={70} height={70} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-13">
                <Image src="/project-element9.png" alt="" width={57} height={57} className="opacity-85" />
              </div>
              {/* Additional project duplicates */}
              <div className="absolute animate-orbit-smooth-15">
                <Image src="/project-element2.png" alt="" width={32} height={32} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-17">
                <Image src="/project-element8.png" alt="" width={38} height={38} className="opacity-80" />
              </div>
            </div>

            <div className="fixed inset-0 flex items-center justify-center z-70 pointer-events-none">
              <div className="absolute animate-orbit-smooth-2">
                <Image src="/project-element2.png" alt="" width={50} height={50} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-4">
                <Image src="/project-element4.png" alt="" width={47} height={47} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-6">
                <Image src="/project-element6.png" alt="" width={65} height={65} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-8">
                <Image src="/project-element8.png" alt="" width={45} height={45} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-10">
                <Image src="/project-element1.png" alt="" width={30} height={30} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-12">
                <Image src="/project-element6.png" alt="" width={25} height={25} className="opacity-70" />
              </div>
              {/* Additional project duplicates */}
              <div className="absolute animate-orbit-smooth-14">
                <Image src="/project-element4.png" alt="" width={52} height={52} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-16">
                <Image src="/project-element7.png" alt="" width={28} height={28} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-18">
                <Image src="/project-element5.png" alt="" width={48} height={48} className="opacity-80" />
              </div>
            </div>
          </>
        )}

        {currentPage === "team" && (
          <>
            <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="absolute animate-orbit-smooth-1">
                <Image src="/team-element1.png" alt="" width={60} height={60} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-3">
                <Image src="/team-element3.png" alt="" width={55} height={55} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-5">
                <Image src="/team-element5.png" alt="" width={42} height={42} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-7">
                <Image src="/team-element7.png" alt="" width={57} height={57} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-9">
                <Image src="/team-element1.png" alt="" width={30} height={30} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-11">
                <Image src="/team-element7.png" alt="" width={25} height={25} className="opacity-70" />
              </div>
              <div className="absolute animate-orbit-smooth-13">
                <Image src="/team-element2.png" alt="" width={37} height={37} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-15">
                <Image src="/team-element5.png" alt="" width={52} height={52} className="opacity-85" />
              </div>
              {/* Additional team duplicates */}
              <div className="absolute animate-orbit-smooth-17">
                <Image src="/team-element4.png" alt="" width={35} height={35} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-19">
                <Image src="/team-element8.png" alt="" width={40} height={40} className="opacity-85" />
              </div>
            </div>

            <div className="fixed inset-0 flex items-center justify-center z-70 pointer-events-none">
              <div className="absolute animate-orbit-smooth-2">
                <Image src="/team-element2.png" alt="" width={50} height={50} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-4">
                <Image src="/team-element4.png" alt="" width={47} height={47} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-6">
                <Image src="/team-element6.png" alt="" width={65} height={65} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-8">
                <Image src="/team-element8.png" alt="" width={45} height={45} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-10">
                <Image src="/team-element3.png" alt="" width={70} height={70} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-12">
                <Image src="/team-element8.png" alt="" width={62} height={62} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-14">
                <Image src="/team-element6.png" alt="" width={22} height={22} className="opacity-70" />
              </div>
              {/* Additional team duplicates */}
              <div className="absolute animate-orbit-smooth-16">
                <Image src="/team-element1.png" alt="" width={43} height={43} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-18">
                <Image src="/team-element3.png" alt="" width={33} height={33} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-20">
                <Image src="/team-element7.png" alt="" width={48} height={48} className="opacity-85" />
              </div>
            </div>
          </>
        )}

        {currentPage === "we-are" && (
          <>
            <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
              <div className="absolute animate-orbit-smooth-1">
                <Image src="/we-are-element1.png" alt="" width={60} height={60} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-3">
                <Image src="/we-are-element3.png" alt="" width={55} height={55} className="opacity-90" />
              </div>
              <div className="absolute animate-orbit-smooth-5">
                <Image src="/we-are-element5.png" alt="" width={57} height={57} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-7">
                <Image src="/we-are-element3.png" alt="" width={70} height={70} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-9">
                <Image src="/we-are-element6.png" alt="" width={42} height={42} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-11">
                <Image src="/we-are-element2.png" alt="" width={37} height={37} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-13">
                <Image src="/we-are-element7.png" alt="" width={65} height={65} className="opacity-85" />
              </div>
              {/* Additional we-are duplicates */}
              <div className="absolute animate-orbit-smooth-15">
                <Image src="/we-are-element4.png" alt="" width={35} height={35} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-17">
                <Image src="/we-are-element8.png" alt="" width={38} height={38} className="opacity-85" />
              </div>
            </div>

            <div className="fixed inset-0 flex items-center justify-center z-70 pointer-events-none">
              <div className="absolute animate-orbit-smooth-2">
                <Image src="/we-are-element2.png" alt="" width={50} height={50} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-4">
                <Image src="/we-are-element4.png" alt="" width={47} height={47} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-6">
                <Image src="/we-are-element1.png" alt="" width={30} height={30} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-8">
                <Image src="/we-are-element5.png" alt="" width={25} height={25} className="opacity-70" />
              </div>
              <div className="absolute animate-orbit-smooth-10">
                <Image src="/we-are-element8.png" alt="" width={45} height={45} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-12">
                <Image src="/we-are-element4.png" alt="" width={22} height={22} className="opacity-70" />
              </div>
              {/* Additional we-are duplicates */}
              <div className="absolute animate-orbit-smooth-14">
                <Image src="/we-are-element6.png" alt="" width={48} height={48} className="opacity-85" />
              </div>
              <div className="absolute animate-orbit-smooth-16">
                <Image src="/we-are-element1.png" alt="" width={52} height={52} className="opacity-80" />
              </div>
              <div className="absolute animate-orbit-smooth-18">
                <Image src="/we-are-element3.png" alt="" width={28} height={28} className="opacity-75" />
              </div>
              <div className="absolute animate-orbit-smooth-20">
                <Image src="/we-are-element7.png" alt="" width={41} height={41} className="opacity-80" />
              </div>
            </div>
          </>
        )}

        <div className="fixed bottom-8 sm:bottom-12 left-1/2 transform -translate-x-1/2 z-50">
          <div className="bg-white/90 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg">
            <div className="flex items-center space-x-6">
              {pages.map((page, index) => {
                const color = getPageColor()
                const isActive = currentPage === page
                return (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    className={`relative flex flex-col items-center space-y-2 transition-all duration-500 touch-manipulation group ${
                      isActive ? "scale-110" : "hover:scale-105"
                    }`}
                  >
                    {/* Section name with slide animation */}
                    <div
                      className={`text-xs font-medium transition-all duration-500 ${
                        isActive
                          ? `text-${color}-600 opacity-100 transform translate-y-0`
                          : "text-gray-400 opacity-70 transform translate-y-1 group-hover:opacity-100 group-hover:translate-y-0"
                      }`}
                    >
                      {pageLabels[page as keyof typeof pageLabels]}
                    </div>

                    {/* Animated dot indicator */}
                    <div
                      className={`relative w-3 h-3 rounded-full transition-all duration-500 ${
                        isActive
                          ? `bg-${color}-500 scale-125 shadow-lg`
                          : "bg-gray-300 hover:bg-gray-400 scale-100 group-hover:scale-110"
                      }`}
                    >
                      {/* Pulse animation for active indicator */}
                      {isActive && (
                        <div className={`absolute inset-0 rounded-full bg-${color}-400 animate-ping opacity-75`}></div>
                      )}
                    </div>

                    {/* Active indicator line */}
                    <div
                      className={`absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-0.5 transition-all duration-500 ${
                        isActive ? `w-8 bg-${color}-500 opacity-100` : "w-0 bg-gray-300 opacity-0"
                      }`}
                    ></div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="fixed bottom-32 sm:bottom-36 left-1/2 transform -translate-x-1/2 z-50">
          <div className="flex items-center space-x-4 sm:space-x-6">
            <button
              onClick={prevPage}
              className="bg-white/90 backdrop-blur-sm rounded-full px-4 sm:px-8 py-2 sm:py-4 shadow-lg hover:shadow-xl hover:bg-white transition-all duration-500 flex items-center space-x-2 text-sm sm:text-lg font-medium min-h-[44px] touch-manipulation"
            >
              <span>←</span>
              <span>Prev</span>
            </button>

            <button
              onClick={nextPage}
              className="bg-white/90 backdrop-blur-sm rounded-full px-4 sm:px-8 py-2 sm:py-4 shadow-lg hover:shadow-xl hover:bg-white transition-all duration-500 flex items-center space-x-2 text-sm sm:text-lg font-medium min-h-[44px] touch-manipulation"
            >
              <span>Next</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
