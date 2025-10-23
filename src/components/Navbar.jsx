const Navbar = () => {
  return (
    <>
      <div id="scrollBar" className="fixed top-0 left-0 h-1 bg-white z-50 transition-all duration-300"></div>

      <nav id="navbar" className="fixed top-0 left-0 w-full bg-white/30 backdrop-blur-lg shadow-lg z-50 flex justify-center transition-all duration-500" role="navigation" aria-label="Main navigation">
        <div id="navbar-inner" className="flex justify-between items-center gap-8 px-8 py-4 max-w-7xl w-full transition-all duration-500 overflow-visible">
          <div className="text-3xl font-bold text-gray-900 drop-shadow flex items-center">
            <i className="fas fa-lightbulb text-yellow-500 mr-2" aria-hidden="true"></i>
            <span className="bg-clip-text text-transparent bg-black">Kidpreneur</span>
          </div>
          <ul className="hidden md:flex gap-8 text-xl font-medium text-gray-900 p-4" role="menubar">
            <li role="none"><a href="#" className="hover:text-black transition" role="menuitem">Home</a></li>
            <li role="none"><a href="#ideas" className="hover:text-black transition" role="menuitem">Explore Ideas</a></li>
            <li role="none"><a href="submit.html" className="hover:text-black transition" role="menuitem">Submit Idea</a></li>
            <li role="none"><a href="features.html" className="hover:text-black transition" role="menuitem">Features</a></li>
          </ul>
          <div className="md:hidden">
            <button id="mobile-menu-button" className="text-gray-900 hover:text-indigo-600 transition" aria-label="Toggle mobile menu" aria-expanded="false" aria-controls="mobile-menu">
              <i className="fas fa-bars text-2xl" aria-hidden="true"></i>
            </button>
          </div>
        </div>
      </nav>

      <div id="mobile-menu" className="fixed top-0 left-0 w-full h-0 bg-white/95 backdrop-blur-lg z-40 overflow-hidden transition-all duration-300 flex flex-col items-center justify-center" role="dialog" aria-modal="true" aria-hidden="true">
        <ul className="flex flex-col gap-8 text-2xl font-medium text-gray-900 text-center" role="menu">
          <li role="none"><a href="#" className="hover:text-indigo-600 transition" role="menuitem">Home</a></li>
          <li role="none"><a href="#ideas" className="hover:text-indigo-600 transition" role="menuitem">Explore Ideas</a></li>
          <li role="none"><a href="submit.html" className="hover:text-indigo-600 transition" role="menuitem">Submit Idea</a></li>
          <li role="none"><a href="features.html" className="hover:text-indigo-600 transition" role="menuitem">Features</a></li>
        </ul>
        <button id="close-menu" className="absolute top-8 right-8 text-gray-900 hover:text-indigo-600 transition" aria-label="Close mobile menu">
          <i className="fas fa-times text-3xl" aria-hidden="true"></i>
        </button>
      </div>
    </>
  )
}

export default Navbar
