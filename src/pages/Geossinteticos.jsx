import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Layers, Shield, Leaf, CheckCircle, Star, Award, Target } from 'lucide-react'

export default function Geossinteticos() {
  const products = [
    {
      id: 'geotextil',
      name: 'Geotêxtil',
      shortDescription: 'Material permeável para separação, filtração e drenagem em projetos de engenharia civil.',
      description: 'Os geotêxteis são materiais amplamente utilizados na engenharia civil e construção, oferecendo soluções eficazes e sustentáveis para uma variedade de aplicações.',
      applications: ['Estradas e pavimentação', 'Sistemas de drenagem', 'Controle de erosão', 'Aterros sanitários'],
      benefits: ['Separação eficiente', 'Filtração controlada', 'Sustentabilidade', 'Durabilidade'],
      href: '/produtos/geotextil'
    },
    {
      id: 'geogrelha',
      name: 'Geogrelha',
      shortDescription: 'Estrutura bidimensional para reforço e estabilização de solos em diversos projetos.',
      description: 'A geogrelha é uma solução inovadora amplamente utilizada em projetos de engenharia civil para reforçar e estabilizar solos.',
      applications: ['Reforço de estradas', 'Contenção de encostas', 'Aterros', 'Muros de arrimo'],
      benefits: ['Reforço de solo', 'Distribuição de cargas', 'Alta resistência', 'Instalação fácil'],
      href: '/produtos/geogrelha'
    }
  ]

  const categoryBenefits = [
    {
      icon: Shield,
      title: 'Proteção Duradoura',
      description: 'Materiais desenvolvidos para resistir a condições extremas e garantir a longevidade das estruturas.'
    },
    {
      icon: Leaf,
      title: 'Sustentabilidade',
      description: 'Soluções ecológicas que reduzem o impacto ambiental e promovem construções sustentáveis.'
    },
    {
      icon: Star,
      title: 'Versatilidade',
      description: 'Produtos adaptáveis para diversas aplicações em engenharia civil e construção.'
    },
    {
      icon: Award,
      title: 'Qualidade Certificada',
      description: 'Todos os produtos seguem rigorosos padrões de qualidade e normas técnicas.'
    }
  ]

  const applications = [
    {
      title: 'Obras Viárias',
      description: 'Reforço e estabilização de estradas, rodovias e vias urbanas.',
      icon: Target
    },
    {
      title: 'Drenagem',
      description: 'Sistemas eficientes de drenagem e controle de águas pluviais.',
      icon: Layers
    },
    {
      title: 'Contenção',
      description: 'Estabilização de encostas e contenção de solos.',
      icon: Shield
    },
    {
      title: 'Aterros',
      description: 'Reforço de aterros sanitários e obras de terra.',
      icon: Leaf
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="section-padding bg-gradient-to-br from-accent-600 to-accent-800 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/10 backdrop-blur-sm w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <Layers className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Geossintéticos
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8 leading-relaxed">
              Soluções avançadas em geotêxteis e geogrelhas para reforço, separação, 
              filtração e drenagem em projetos de engenharia civil.
            </p>
            <Link
              to="#produtos"
              className="inline-flex items-center space-x-2 bg-white text-accent-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
            >
              <span>Ver Produtos</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Por que escolher Geossintéticos?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Os geossintéticos representam a evolução na engenharia civil, oferecendo 
              soluções sustentáveis e eficientes para diversos desafios construtivos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categoryBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="bg-accent-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-accent-600" />
                </div>
                <h3 className="text-xl font-bold text-primary-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="produtos" className="section-padding">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold gradient-text mb-6">
              Nossos Produtos Geossintéticos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Linha completa de geotêxteis e geogrelhas para atender às necessidades 
              mais exigentes da engenharia moderna.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                <div className="p-8">
                  <div className="flex flex-col h-full">
                    <h3 className="text-2xl font-bold text-primary-900 mb-4">
                      {product.name}
                    </h3>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mb-6">
                      <h4 className="font-semibold text-primary-900 mb-3">Principais aplicações:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {product.applications.map((application) => (
                          <div key={application} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-accent-600 flex-shrink-0" />
                            <span className="text-gray-600 text-sm">{application}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-8">
                      <h4 className="font-semibold text-primary-900 mb-3">Benefícios principais:</h4>
                      <div className="flex flex-wrap gap-2">
                        {product.benefits.map((benefit) => (
                          <span
                            key={benefit}
                            className="bg-accent-100 text-accent-800 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link
                        to={product.href}
                        className="inline-flex items-center space-x-2 bg-accent-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-accent-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        <span>Ver Detalhes</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-gray-900 to-primary-900 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Principais Aplicações
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Os geossintéticos são versáteis e podem ser aplicados em diversos 
              tipos de projetos de engenharia civil.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {applications.map((application, index) => (
              <motion.div
                key={application.title}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-accent-500/20 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <application.icon className="w-8 h-8 text-accent-300" />
                </div>
                <h3 className="text-xl font-bold mb-3">
                  {application.title}
                </h3>
                <p className="text-gray-300">
                  {application.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="text-center mt-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <Link
              to="/#contato"
              className="inline-flex items-center space-x-2 bg-accent-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent-700 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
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