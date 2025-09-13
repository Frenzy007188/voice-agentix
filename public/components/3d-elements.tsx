"use client"

import { useEffect, useState } from "react"

interface ThreeDElementsProps {
  page: string
  isVisible: boolean
  isTransitioning?: boolean
}

export default function ThreeDElements({ page, isVisible, isTransitioning }: ThreeDElementsProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  const getShapesForPage = () => {
    switch (page) {
      case "projects":
        return [
          { src: "/3d-shapes/green-sphere.png", alt: "Green Sphere" },
          { src: "/3d-shapes/green-chain.png", alt: "Green Chain" },
          { src: "/3d-shapes/green-torus.png", alt: "Green Torus" },
          { src: "/3d-shapes/green-knot.png", alt: "Green Knot" },
          { src: "/3d-shapes/green-arrows.png", alt: "Green Arrows" },
          { src: "/3d-shapes/green-ovals.png", alt: "Green Ovals" },
        ]
      case "team":
        return [
          { src: "/3d-shapes/blue-bounce.png", alt: "Blue Bounce" },
          { src: "/3d-shapes/blue-torus.png", alt: "Blue Torus" },
          { src: "/3d-shapes/blue-infinity.png", alt: "Blue Infinity" },
          { src: "/3d-shapes/blue-knot.png", alt: "Blue Knot" },
          { src: "/3d-shapes/blue-loop.png", alt: "Blue Loop" },
          { src: "/3d-shapes/blue-flower.png", alt: "Blue Flower" },
        ]
      case "we-are":
        return [
          { src: "/3d-shapes/red-twisted.png", alt: "Red Twisted" },
          { src: "/3d-shapes/red-bars.png", alt: "Red Bars" },
          { src: "/3d-shapes/red-infinity.png", alt: "Red Infinity" },
          { src: "/3d-shapes/red-knot.png", alt: "Red Knot" },
          { src: "/3d-shapes/red-sphere-cluster.png", alt: "Red Sphere Cluster" },
          { src: "/3d-shapes/red-spiky.png", alt: "Red Spiky" },
        ]
      default:
        return [
          { src: "/3d-shapes/triangular-knot.png", alt: "Triangular Knot" },
          { src: "/3d-shapes/oval-torus.png", alt: "Oval Torus" },
          { src: "/3d-shapes/infinity-symbol.png", alt: "Infinity Symbol" },
          { src: "/3d-shapes/wireframe-knot.png", alt: "Wireframe Knot" },
          { src: "/3d-shapes/ridged-sphere.png", alt: "Ridged Sphere" },
          { src: "/3d-shapes/spiral-coil.png", alt: "Spiral Coil" },
        ]
    }
  }

  const shapes = getShapesForPage()

  const getPageElements = () => {
    const getColorFilter = () => {
      switch (page) {
        case "projects":
          return "brightness(1.1) contrast(1.1)"
        case "team":
          return "brightness(1.1) contrast(1.1)"
        case "we-are":
          return "brightness(1.1) contrast(1.1)"
        default:
          return "grayscale(0.2) brightness(0.7) contrast(1.1)"
      }
    }

    const rotationDirection = page === "home" || page === "we-are" ? "reverse" : "normal"
    const colorFilter = getColorFilter()

    const getAnimationStyle = (spinDuration: number, secondaryAnimation: string, delay = 0, zIndex = 10) => ({
      filter: colorFilter,
      zIndex: zIndex,
      animationName: isTransitioning ? "revolution, spin, " + secondaryAnimation : "spin, " + secondaryAnimation,
      animationDuration: isTransitioning
        ? "0.6s, " + spinDuration + "s, " + getSecondaryDuration(secondaryAnimation)
        : spinDuration + "s, " + getSecondaryDuration(secondaryAnimation),
      animationTimingFunction: isTransitioning
        ? "cubic-bezier(0.68, -0.55, 0.265, 1.55), linear, ease-in-out"
        : "linear, ease-in-out",
      animationIterationCount: "infinite",
      animationDirection: rotationDirection + ", " + rotationDirection + ", " + rotationDirection,
      animationDelay: delay > 0 ? delay + "s" : "0s",
    })

    const getSecondaryDuration = (animation: string) => {
      switch (animation) {
        case "float":
          return "6s"
        case "sway":
          return "8s"
        case "wiggle":
          return "7s"
        case "orbit":
          return "12s"
        case "bounce":
          return "4s"
        case "pulse":
          return "5s"
        case "ribbon":
          return "6s"
        case "spiral":
          return "9s"
        default:
          return "5s"
      }
    }

    return (
      <>
        <img
          src={shapes[0]?.src || "/placeholder.svg"}
          alt={shapes[0]?.alt || "Shape"}
          className="absolute top-1/4 right-8 sm:right-16 w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 object-contain"
          style={getAnimationStyle(15, "float", 0, 5)}
        />
        <img
          src={shapes[1]?.src || "/placeholder.svg"}
          alt={shapes[1]?.alt || "Shape"}
          className="absolute top-1/3 left-1/4 w-44 h-44 sm:w-56 sm:h-56 md:w-60 md:h-60 object-contain"
          style={getAnimationStyle(20, "wiggle", 0.5, 5)}
        />
        <img
          src={shapes[2]?.src || "/placeholder.svg"}
          alt={shapes[2]?.alt || "Shape"}
          className="absolute top-1/5 right-1/3 w-36 h-36 sm:w-48 sm:h-48 md:w-52 md:h-52 object-contain"
          style={getAnimationStyle(18, "orbit", 1, 5)}
        />
        <img
          src={shapes[3]?.src || "/placeholder.svg"}
          alt={shapes[3]?.alt || "Shape"}
          className="absolute top-32 sm:top-40 left-8 sm:left-16 w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain"
          style={getAnimationStyle(14, "ribbon", 1.5, 5)}
        />
        <img
          src={shapes[0]?.src || "/placeholder.svg"}
          alt={shapes[0]?.alt || "Shape"}
          className="absolute bottom-1/2 right-6 sm:right-12 w-32 h-32 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
          style={getAnimationStyle(16, "spiral", 2, 5)}
        />
        <img
          src={shapes[1]?.src || "/placeholder.svg"}
          alt={shapes[1]?.alt || "Shape"}
          className="absolute bottom-1/3 left-6 sm:left-12 w-38 h-38 sm:w-48 sm:h-48 md:w-52 md:h-52 object-contain"
          style={getAnimationStyle(12, "sway", 0.8, 5)}
        />
        <img
          src={shapes[2]?.src || "/placeholder.svg"}
          alt={shapes[2]?.alt || "Shape"}
          className="absolute bottom-40 sm:bottom-48 left-1/3 w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain"
          style={getAnimationStyle(6, "float", 2.5, 5)}
        />
        <img
          src={shapes[3]?.src || "/placeholder.svg"}
          alt={shapes[3]?.alt || "Shape"}
          className="absolute top-20 sm:top-28 right-6 sm:right-10 w-26 h-26 sm:w-34 sm:h-34 md:w-38 md:h-38 object-contain"
          style={getAnimationStyle(9, "sway", 3, 5)}
        />

        {shapes.length > 4 && (
          <>
            <img
              src={shapes[4].src || "/placeholder.svg"}
              alt={shapes[4].alt}
              className="absolute top-40 sm:top-48 right-1/4 w-30 h-30 sm:w-40 sm:h-40 md:w-44 md:h-44 object-contain"
              style={getAnimationStyle(10, "bounce", 1, 70)}
            />
            <img
              src={shapes[5].src || "/placeholder.svg"}
              alt={shapes[5].alt}
              className="absolute bottom-24 sm:bottom-32 right-12 sm:right-20 w-32 h-32 sm:w-42 sm:h-42 md:w-46 md:h-46 object-contain"
              style={getAnimationStyle(8, "pulse", 2, 70)}
            />
            <img
              src={shapes[4].src || "/placeholder.svg"}
              alt={shapes[4].alt}
              className="absolute top-16 left-1/2 w-26 h-26 sm:w-36 sm:h-36 md:w-40 md:h-40 object-contain"
              style={getAnimationStyle(11, "wiggle", 0.8, 70)}
            />
            <img
              src={shapes[5].src || "/placeholder.svg"}
              alt={shapes[5].alt}
              className="absolute bottom-16 right-1/2 w-28 h-28 sm:w-38 sm:h-38 md:w-42 md:h-42 object-contain"
              style={getAnimationStyle(13, "orbit", 1.2, 70)}
            />
            <img
              src={shapes[0].src || "/placeholder.svg"}
              alt={shapes[0].alt}
              className="absolute top-1/2 left-4 sm:left-8 w-22 h-22 sm:w-32 sm:h-32 md:w-36 md:h-36 object-contain"
              style={getAnimationStyle(7, "float", 2.5, 70)}
            />
            <img
              src={shapes[1].src || "/placeholder.svg"}
              alt={shapes[1].alt}
              className="absolute top-1/2 right-4 sm:right-8 w-24 h-24 sm:w-34 sm:h-34 md:w-38 md:h-38 object-contain"
              style={getAnimationStyle(17, "spiral", 1.8, 70)}
            />

            <img
              src={shapes[2].src || "/placeholder.svg"}
              alt={shapes[2].alt}
              className="absolute top-12 left-12 w-20 h-20 sm:w-28 sm:h-28 md:w-32 md:h-32 object-contain"
              style={getAnimationStyle(19, "bounce", 3.2, 5)}
            />
            <img
              src={shapes[3].src || "/placeholder.svg"}
              alt={shapes[3].alt}
              className="absolute bottom-12 right-1/4 w-34 h-34 sm:w-44 sm:h-44 md:w-48 md:h-48 object-contain"
              style={getAnimationStyle(21, "ribbon", 2.8, 70)}
            />
            <img
              src={shapes[0].src || "/placeholder.svg"}
              alt={shapes[0].alt}
              className="absolute top-3/4 left-1/5 w-18 h-18 sm:w-26 sm:h-26 md:w-30 md:h-30 object-contain"
              style={getAnimationStyle(14, "pulse", 4, 5)}
            />
            <img
              src={shapes[1].src || "/placeholder.svg"}
              alt={shapes[1].alt}
              className="absolute top-1/6 right-1/5 w-22 h-22 sm:w-30 sm:h-30 md:w-34 md:h-34 object-contain"
              style={getAnimationStyle(16, "sway", 3.5, 70)}
            />
          </>
        )}
      </>
    )
  }

  return (
    <div className="fixed inset-0 pointer-events-none">
      {getPageElements()}

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(8deg); }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(-15deg); }
          50% { transform: rotate(15deg); }
        }
        
        @keyframes sway {
          0%, 100% { transform: rotate(-8deg) translateX(0px); }
          50% { transform: rotate(8deg) translateX(12px); }
        }
        
        @keyframes ribbon {
          0%, 100% { transform: rotate(-15deg) scaleX(1); }
          50% { transform: rotate(-10deg) scaleX(1.2); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @keyframes orbit {
          0% { transform: rotate(0deg) translateX(30px) rotate(0deg); }
          100% { transform: rotate(360deg) translateX(30px) rotate(-360deg); }
        }

        @keyframes spiral {
          0%, 100% { transform: rotate(0deg) scale(1); }
          25% { transform: rotate(90deg) scale(1.1); }
          50% { transform: rotate(180deg) scale(0.9); }
          75% { transform: rotate(270deg) scale(1.1); }
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-15px) scale(1.1); }
        }

        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.2); }
        }

        /* Enhanced revolution animation that moves elements around entire website */
        @keyframes revolution {
          0% { transform: translateX(0) translateY(0) rotate(0deg) scale(1); }
          12.5% { transform: translateX(25vw) translateY(-15vh) rotate(45deg) scale(1.05); }
          25% { transform: translateX(40vw) translateY(0) rotate(90deg) scale(0.95); }
          37.5% { transform: translateX(25vw) translateY(15vh) rotate(135deg) scale(1.1); }
          50% { transform: translateX(0) translateY(20vh) rotate(180deg) scale(0.9); }
          62.5% { transform: translateX(-25vw) translateY(15vh) rotate(225deg) scale(1.05); }
          75% { transform: translateX(-40vw) translateY(0) rotate(270deg) scale(0.95); }
          87.5% { transform: translateX(-25vw) translateY(-15vh) rotate(315deg) scale(1.1); }
          100% { transform: translateX(0) translateY(0) rotate(360deg) scale(1); }
        }
        
        @media (max-width: 640px) {
          @keyframes float {
            0%, 100% { transform: translateY(0px) rotate(0deg); }
            50% { transform: translateY(-15px) rotate(5deg); }
          }
          
          @keyframes sway {
            0%, 100% { transform: rotate(-6deg) translateX(0px); }
            50% { transform: rotate(6deg) translateX(8px); }
          }

          @keyframes orbit {
            0% { transform: rotate(0deg) translateX(20px) rotate(0deg); }
            100% { transform: rotate(360deg) translateX(20px) rotate(-360deg); }
          }

          @keyframes revolution {
            0% { transform: translateX(0) translateY(0) rotate(0deg) scale(1); }
            12.5% { transform: translateX(20vw) translateY(-10vh) rotate(45deg) scale(1.05); }
            25% { transform: translateX(30vw) translateY(0) rotate(90deg) scale(0.95); }
            37.5% { transform: translateX(20vw) translateY(10vh) rotate(135deg) scale(1.1); }
            50% { transform: translateX(0) translateY(15vh) rotate(180deg) scale(0.9); }
            62.5% { transform: translateX(-20vw) translateY(10vh) rotate(225deg) scale(1.05); }
            75% { transform: translateX(-30vw) translateY(0) rotate(270deg) scale(0.95); }
            87.5% { transform: translateX(-20vw) translateY(-10vh) rotate(315deg) scale(1.1); }
            100% { transform: translateX(0) translateY(0) rotate(360deg) scale(1); }
          }
        }
      `}</style>
    </div>
  )
}
