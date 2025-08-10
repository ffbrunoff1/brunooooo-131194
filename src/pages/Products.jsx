import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Layers, PipeIcon, Shield, Award, Star, CheckCircle } from 'lucide-react'

export default function Products() {
  const productCategories = [
    {
      id: 'geossinteticos',
      title: 'Geossintéticos',
      description: 'Soluções avançadas em geotêxteis e geogrelhas para reforço, separação, filtração e drenagem em projetos de engenharia civil.',
      icon: Layers,
      href: '/geossinteticos',
      color: 'from-accent-500 to-accent-700',
      products: [
        {
          name: 'Geotêxtil',
          shortDesc: 'Material permeável para separação, filtração e drenagem',
          href: '/produtos/geotextil'
        },
        {
          name: 'Geogrelha',
          shortDesc: 'Estrutura para reforço e estabilização de solos',
          href: '/produtos/geogrelha'
        }
      ]
    },
    {
      id: 'tubos',
      title: 'Tubos',
      description: 'Sistemas completos de tubulação para drenagem, condução elétrica e diversas aplicações industriais e residenciais.',
      icon: PipeIcon,
      href: '/tubos',
      color: 'from-primary-600 to-primary-800',
      products: [
        {
          name: 'Tubo Dreno',
          shortDesc: 'Sistema eficiente para drenagem e escoamento',
          href: '/produtos/tubo-dreno'
        },
        {
          name: 'Eletroduto',
          shortDesc: 'Proteção e organização para instalações elétricas',
          href: '/produtos/eletroduto'
        }
      ]
    }
  ]

  const allProducts = [
    {
      id: 'geotextil',
      name: 'Geotêxtil',
      category: 'Geossintéticos',
      description: 'Os geotêxteis são materiais amplamente utilizados na engenharia civil e construção, oferecendo soluções eficazes e sustentáveis para uma variedade de aplicações.',
      features: ['Separação de materiais', 'Filtração eficiente', 'Drenagem controlada', 'Sustentabilidade'],
      href: '/produtos/geotextil',
      color: 'accent'
    },
    {
      id: 'geogrelha',
      name: 'Geogrelha',
      category: 'Geossintéticos',
      description: 'A geogrelha é uma solução inovadora amplamente utilizada em projetos de engenharia civil para reforçar e estabilizar solos.',
      features: ['Reforço de solo', 'Alta resistência', 'Distribuição de cargas', 'Durabilidade excepcional'],
      href: '/produtos/geogrelha',
      color: 'accent'
    },
    {
      id: 'tubo-dreno',
      name: 'Tubo Dreno',
      category: 'Tubos',
      description: 'O tubo dreno é um componente essencial em projetos de drenagem que oferece eficiência e durabilidade em diversas aplicações.',
      features: ['Drenagem eficiente', 'Fácil instalação', 'Resistência superior', 'Variedade de diâmetros'],
      href: '/produtos/tubo-dreno',
      color: 'primary'
    },
    {
      id: 'eletroduto',
      name: 'Eletroduto',
      category: 'Tubos',
      description: 'Os eletrodutos são fundamentais em instalações elétricas, garantindo organização e proteção para os fios e cabos.',
      features: ['Proteção elétrica', 'Diversos materiais', 'Flexível ou rígido', 'Normas técnicas'],
      href: '/produtos/eletroduto',
      color: 'primary'
    }
  ]

  const benefits = [
    {
      icon: Shield,
      title: 'Qualidade Garantida',
      description: 'Produtos certificados e testados seguindo os mais rigorosos padrões de qualidade.'
    },
    {
      icon: Award,
      title: 'Durabilidade Comprovada',
      description: 'Materiais desenvolvidos para resistir a condições extremas e garantir longevidade.'
    },
    {
      icon: Star,
      title: 'Suporte Especializado',
      description: 'Equipe técnica qualificada para orientar na escolha e aplicação dos produtos.'
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-900 to-accent-700 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Nossos Produtos
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8">
              Materiais de alta performance para construção civil. 
              Geossintéticos e tubos que transformam projetos em realidades duradouras.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Categorias de Produtos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore nossas duas principais linhas de produtos especializados para construção civil.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {productCategories.map((category, index) => (
              <motion.div
                key={category.id}
                className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="flex flex-col h-full">
                  <div className={`bg-gradient-to-r ${category.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6`}>
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-primary-900 mb-4">
                    {category.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {category.description}
                  </p>

                  <div className="space-y-3 mb-8">
                    {category.products.map((product) => (
                      <div key={product.name} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors duration-200">
                        <Link 
                          to={product.href}
                          className="block"
                        >
                          <h4 className="font-semibold text-primary-900 mb-1 hover:text-accent-600 transition-colors duration-200">
                            {product.name}
                          </h4>
                          <p className="text-gray-600 text-sm">
                            {product.shortDesc}
                          </p>
                        </Link>
                      </div>
                    ))}
                  </div>

                  <div className="mt-auto">
                    <Link
                      to={category.href}
                      className="inline-flex items-center space-x-2 bg-primary-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      <span>Ver Categoria</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-center gradient-text mb-12">
              Todos os Produtos
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {allProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-2xl transition-all duration-300"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-xl font-bold text-primary-900">
                        {product.name}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        product.color === 'accent' 
                          ? 'bg-accent-100 text-accent-800' 
                          : 'bg-primary-100 text-primary-800'
                      }`}>
                        {product.category}
                      </span>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-900 mb-3">Principais características:</h4>
                      <div className="space-y-2">
                        {product.features.map((feature) => (
                          <div key={feature} className="flex items-center space-x-2">
                            <CheckCircle className={`w-4 h-4 flex-shrink-0 ${
                              product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                            }`} />
                            <span className="text-gray-600 text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link
                        to={product.href}
                        className={`inline-flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                          product.color === 'accent'
                            ? 'bg-accent-600 text-white hover:bg-accent-700'
                            : 'bg-primary-900 text-white hover:bg-primary-800'
                        }`}
                      >
                        <span>Ver Detalhes</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="bg-gradient-to-br from-primary-900 to-accent-700 rounded-2xl p-12 text-white text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Por que escolher nossos produtos?
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-white/10 backdrop-blur-sm w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-accent-300" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                  <p className="text-gray-200">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            <Link
              to="/#contato"
              className="inline-flex items-center space-x-2 bg-white text-primary-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              <span>Solicitar Orçamento</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}