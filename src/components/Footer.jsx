import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, ArrowRight, ExternalLink } from 'lucide-react'

export default function Footer() {
  const quickLinks = [
    { name: 'Início', href: '/' },
    { name: 'Produtos', href: '/produtos' },
    { name: 'Geossintéticos', href: '/geossinteticos' },
    { name: 'Tubos', href: '/tubos' },
    { name: 'Sobre', href: '/#sobre' },
    { name: 'Contato', href: '/#contato' }
  ]

  const products = [
    { name: 'Geotêxtil', href: '/produtos/geotextil' },
    { name: 'Geogrelha', href: '/produtos/geogrelha' },
    { name: 'Tubo Dreno', href: '/produtos/tubo-dreno' },
    { name: 'Eletroduto', href: '/produtos/eletroduto' }
  ]

  const contactInfo = [
    {
      icon: Phone,
      text: '(11) 99999-9999',
      href: 'tel:+5511999999999'
    },
    {
      icon: Mail,
      text: 'contato@brunooooo.com.br',
      href: 'mailto:contato@brunooooo.com.br'
    },
    {
      icon: MapPin,
      text: 'São Paulo, SP - Brasil',
      href: '#'
    }
  ]

  return (
    <footer className="bg-gradient-to-br from-primary-900 to-accent-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Link to="/" className="flex items-center mb-6">
                <img
                  src="https://qotdwocbcoirjlqjkjhq.supabase.co/storage/v1/object/imagens.website.creation/ad5c31a2-f045-4f97-a0ab-2d4f0e6a69e7/logo_1754854064169_0.png"
                  alt="Brunooooo"
                  className="h-12 w-auto invert"
                />
              </Link>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Especialistas em materiais para construção civil. Oferecemos geossintéticos 
                e tubos de alta qualidade para projetos mais duráveis e eficientes.
              </p>

              <div className="space-y-3">
                {contactInfo.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.href}
                    className="flex items-center space-x-3 text-gray-300 hover:text-accent-400 transition-colors duration-300 group"
                    whileHover={{ x: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <item.icon className="w-4 h-4 text-accent-400" />
                    <span className="group-hover:underline">{item.text}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Links Rápidos</h3>
              <div className="space-y-3">
                {quickLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="block text-gray-300 hover:text-accent-400 transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Nossos Produtos</h3>
              <div className="space-y-3">
                {products.map((product) => (
                  <Link
                    key={product.name}
                    to={product.href}
                    className="block text-gray-300 hover:text-accent-400 transition-colors duration-300 hover:translate-x-1 transform"
                  >
                    {product.name}
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <h3 className="text-xl font-bold mb-6">Newsletter</h3>
              <p className="text-gray-300 mb-6">
                Receba novidades sobre produtos e dicas para seus projetos.
              </p>
              
              <div className="space-y-4">
                <div className="flex">
                  <input
                    type="email"
                    placeholder="Seu e-mail"
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-l-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent-500"
                  />
                  <button className="bg-accent-600 hover:bg-accent-700 px-4 py-3 rounded-r-lg transition-colors duration-300">
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
                
                <Link
                  to="/#contato"
                  className="inline-flex items-center space-x-2 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg transition-all duration-300 border border-white/20"
                >
                  <span>Solicitar Orçamento</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          className="border-t border-white/20 py-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              <p>&copy; 2024 Brunooooo. Todos os direitos reservados.</p>
            </div>
            
            <div className="flex items-center space-x-4 text-sm text-gray-300">
              <span>Criado com</span>
              <motion.a
                href="https://papum.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-400 hover:text-accent-300 transition-colors duration-300 font-semibold"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                Papum
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}