"use client"

interface PageContentProps {
  page: string
  isVisible: boolean
}

export default function PageContent({ page, isVisible }: PageContentProps) {
  const getPageContent = () => {
    switch (page) {
      case "projects":
        return (
          <div className="text-center space-y-3 sm:space-y-4 px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Our Projects</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xs sm:max-w-md mx-auto leading-relaxed">
              Innovative solutions and cutting-edge developments that shape the future.
            </p>
            <div className="flex justify-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-600 rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>
        )
      case "team":
        return (
          <div className="text-center space-y-3 sm:space-y-4 px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Our Team</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xs sm:max-w-md mx-auto leading-relaxed">
              Talented individuals working together to create extraordinary experiences.
            </p>
            <div className="flex justify-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-blue-500 rounded-full animate-bounce"></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-blue-400 rounded-full animate-bounce"
                style={{ animationDelay: "0.1s" }}
              ></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-blue-600 rounded-full animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
            </div>
          </div>
        )
      case "we-are":
        return (
          <div className="text-center space-y-3 sm:space-y-4 px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">We Are</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xs sm:max-w-md mx-auto leading-relaxed">
              Visionaries, creators, and innovators dedicated to transforming ideas into reality.
            </p>
            <div className="flex justify-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-500 rounded-full animate-ping"></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-400 rounded-full animate-ping"
                style={{ animationDelay: "0.3s" }}
              ></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-red-600 rounded-full animate-ping"
                style={{ animationDelay: "0.6s" }}
              ></div>
            </div>
          </div>
        )
      default: // home
        return (
          <div className="text-center space-y-3 sm:space-y-4 px-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Welcome Home</h2>
            <p className="text-sm sm:text-base text-gray-600 max-w-xs sm:max-w-md mx-auto leading-relaxed">
              Experience the future of digital innovation with DOJO.
            </p>
            <div className="flex justify-center space-x-3 sm:space-x-4 mt-4 sm:mt-6">
              <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gray-500 rounded-full animate-pulse"></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gray-400 rounded-full animate-pulse"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gray-600 rounded-full animate-pulse"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>
        )
    }
  }

  return (
    <div
      className={`transition-all duration-500 transform ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      {getPageContent()}
    </div>
  )
}
