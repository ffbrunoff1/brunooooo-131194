import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Shield, Layers, PipeIcon, Zap, CheckCircle, Star } from 'lucide-react'

export default function Services() {
  const productCategories = [
    {
      title: 'Geossintéticos',
      description: 'Soluções avançadas para reforço, separação, filtração e drenagem em projetos de engenharia civil.',
      icon: Layers,
      products: ['Geotêxtil', 'Geogrelha'],
      href: '/geossinteticos',
      color: 'from-accent-500 to-accent-700',
      benefits: [
        'Redução de custos de manutenção',
        'Aumento da vida útil das estruturas',
        'Sustentabilidade ambiental',
        'Facilidade de instalação'
      ]
    },
    {
      title: 'Tubos',
      description: 'Sistemas completos de tubulação para drenagem, condução elétrica e diversas aplicações industriais.',
      icon: PipeIcon,
      products: ['Tubo Dreno', 'Eletroduto'],
      href: '/tubos',
      color: 'from-primary-600 to-primary-800',
      benefits: [
        'Alta resistência e durabilidade',
        'Proteção contra corrosão',
        'Variedade de diâmetros',
        'Fácil manuseio e instalação'
      ]
    }
  ]

  const features = [
    {
      icon: Shield,
      title: 'Qualidade Certificada',
      description: 'Todos os nossos produtos passam por rigorosos testes de qualidade e possuem certificações técnicas.'
    },
    {
      icon: Zap,
      title: 'Entrega Rápida',
      description: 'Logística otimizada para garantir que seus materiais cheguem no prazo e em perfeitas condições.'
    },
    {
      icon: Star,
      title: 'Suporte Técnico',
      description: 'Equipe especializada para orientar na escolha e aplicação dos produtos mais adequados ao seu projeto.'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Nossos Produtos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transforme seus projetos com materiais de alta performance e tecnologia de ponta. 
            Oferecemos soluções completas para construção civil.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          {productCategories.map((category, index) => (
            <motion.div
              key={category.title}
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

                <div className="mb-6">
                  <h4 className="font-semibold text-primary-900 mb-3">Produtos inclusos:</h4>
                  <div className="flex flex-wrap gap-2">
                    {category.products.map((product) => (
                      <span
                        key={product}
                        className="bg-accent-100 text-accent-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-semibold text-primary-900 mb-3">Principais benefícios:</h4>
                  <div className="space-y-2">
                    {category.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-accent-600 flex-shrink-0" />
                        <span className="text-gray-600 text-sm">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto">
                  <Link
                    to={category.href}
                    className="inline-flex items-center space-x-2 bg-primary-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    <span>Ver Produtos</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="bg-gradient-to-br from-primary-900 to-accent-700 rounded-2xl p-12 text-white relative overflow-hidden"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <div className="text-center mb-12">
              <h3 className="text-3xl md:text-4xl font-bold mb-6">
                Por que escolher nossos produtos?
              </h3>
              <p className="text-xl text-gray-200 max-w-2xl mx-auto">
                Oferecemos mais do que produtos - oferecemos soluções completas para seus projetos.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-white/10 backdrop-blur-sm w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-accent-300" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                  <p className="text-gray-200">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                to="/produtos"
                className="inline-flex items-center space-x-2 bg-white text-primary-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                <span>Ver Todos os Produtos</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}