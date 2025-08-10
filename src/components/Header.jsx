import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ChevronDown, ChevronRight } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Início', href: '/' },
    {
      name: 'Produtos',
      href: '/produtos',
      children: [
        { name: 'Todos os Produtos', href: '/produtos' },
        { name: 'Geossintéticos', href: '/geossinteticos' },
        { name: 'Tubos', href: '/tubos' }
      ]
    },
    { name: 'Sobre', href: '/#sobre' },
    { name: 'Contato', href: '/#contato' }
  ]

  const handleDropdownClick = (name) => {
    setActiveDropdown(activeDropdown === name ? null : name)
  }

  const isHomePage = location.pathname === '/'
  const headerBg = isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'
  const textColor = isScrolled ? 'text-primary-900' : (isHomePage ? 'text-white' : 'text-primary-900')
  const logoFilter = isScrolled ? '' : (isHomePage ? 'invert' : '')

  return (
    <motion.header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${headerBg}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center">
            <motion.img
              src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/logo_1754854064169_0.png"
              alt="Brunooooo"
              className={`h-12 w-auto transition-all duration-300 ${logoFilter}`}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            />
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <div key={item.name} className="relative group">
                {item.children ? (
                  <div>
                    <button
                      className={`${textColor} hover:text-accent-600 font-medium transition-colors duration-300 flex items-center space-x-1`}
                      onClick={() => handleDropdownClick(item.name)}
                    >
                      <span>{item.name}</span>
                      <ChevronDown className="w-4 h-4" />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === item.name && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-100 py-2 z-50"
                        >
                          {item.children.map((child) => (
                            <Link
                              key={child.name}
                              to={child.href}
                              className="block px-4 py-2 text-primary-900 hover:bg-gray-50 hover:text-accent-600 transition-colors duration-200"
                              onClick={() => setActiveDropdown(null)}
                            >
                              {child.name}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className={`${textColor} hover:text-accent-600 font-medium transition-colors duration-300`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:flex">
            <Link
              to="/#contato"
              className="bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Solicitar Orçamento
            </Link>
          </div>

          <button
            className={`lg:hidden ${textColor} hover:text-accent-600 transition-colors duration-300`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-100"
            >
              <div className="px-4 py-6 space-y-4">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.children ? (
                      <div>
                        <button
                          className="flex items-center justify-between w-full text-left text-primary-900 hover:text-accent-600 font-medium py-2"
                          onClick={() => handleDropdownClick(item.name)}
                        >
                          <span>{item.name}</span>
                          <ChevronRight className={`w-4 h-4 transform transition-transform ${activeDropdown === item.name ? 'rotate-90' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.name && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-4 space-y-2"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.name}
                                  to={child.href}
                                  className="block text-gray-600 hover:text-accent-600 py-1 transition-colors duration-200"
                                  onClick={() => {
                                    setIsMobileMenuOpen(false)
                                    setActiveDropdown(null)
                                  }}
                                >
                                  {child.name}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        className="block text-primary-900 hover:text-accent-600 font-medium py-2 transition-colors duration-300"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <Link
                  to="/#contato"
                  className="block bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold text-center hover:bg-accent-700 transition-all duration-300 mt-4"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Solicitar Orçamento
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}