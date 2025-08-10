import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, PipeIcon, Shield, Zap, CheckCircle, Star, Award, Droplets } from 'lucide-react'

export default function Tubos() {
  const products = [
    {
      id: 'tubo-dreno',
      name: 'Tubo Dreno',
      shortDescription: 'Sistema eficiente para drenagem e escoamento de água em diversas aplicações.',
      description: 'O tubo dreno é um componente essencial em projetos de drenagem que oferece eficiência e durabilidade em diversas aplicações.',
      applications: ['Drenagem de terrenos', 'Sistemas agrícolas', 'Fundações de edifícios', 'Campos esportivos'],
      benefits: ['Prevenção de alagamentos', 'Controle de erosão', 'Fácil instalação', 'Baixa manutenção'],
      href: '/produtos/tubo-dreno'
    },
    {
      id: 'eletroduto',
      name: 'Eletroduto',
      shortDescription: 'Proteção e organização para instalações elétricas em ambientes diversos.',
      description: 'Os eletrodutos são fundamentais em instalações elétricas, garantindo organização e proteção para os fios e cabos.',
      applications: ['Instalações residenciais', 'Edifícios comerciais', 'Indústrias', 'Automação predial'],
      benefits: ['Proteção contra curtos', 'Organização dos cabos', 'Resistência a impactos', 'Facilidade de manutenção'],
      href: '/produtos/eletroduto'
    }
  ]

  const categoryBenefits = [
    {
      icon: Shield,
      title: 'Proteção Completa',
      description: 'Sistemas de tubulação que oferecem máxima proteção contra agentes externos e condições adversas.'
    },
    {
      icon: Zap,
      title: 'Instalação Rápida',
      description: 'Produtos projetados para facilitar a instalação, reduzindo tempo e custos de mão de obra.'
    },
    {
      icon: Star,
      title: 'Alta Durabilidade',
      description: 'Materiais de qualidade superior que garantem longa vida útil e resistência excepcional.'
    },
    {
      icon: Award,
      title: 'Normas Técnicas',
      description: 'Todos os produtos atendem rigorosamente às normas técnicas e padrões de qualidade.'
    }
  ]

  const applications = [
    {
      title: 'Drenagem',
      description: 'Sistemas completos para controle e escoamento de águas.',
      icon: Droplets
    },
    {
      title: 'Instalações Elétricas',
      description: 'Proteção e organização de cabos e fios elétricos.',
      icon: Zap
    },
    {
      title: 'Obras Residenciais',
      description: 'Soluções para construções residenciais e comerciais.',
      icon: Shield
    },
    {
      title: 'Projetos Industriais',
      description: 'Tubulação para aplicações industriais complexas.',
      icon: Star
    }
  ]

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/10 backdrop-blur-sm w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <PipeIcon className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Tubos
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto mb-8 leading-relaxed">
              Sistemas completos de tubulação para drenagem, condução elétrica 
              e diversas aplicações industriais e residenciais.
            </p>
            <Link
              to="#produtos"
              className="inline-flex items-center space-x-2 bg-white text-primary-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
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
              Vantagens dos Nossos Tubos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Oferecemos soluções completas em tubulação com produtos de alta qualidade 
              para atender às mais diversas necessidades construtivas.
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
                <div className="bg-primary-100 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-primary-600" />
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
              Nossa Linha de Tubos
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Produtos especializados para drenagem e instalações elétricas, 
              desenvolvidos para oferecer máxima eficiência e durabilidade.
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
                            <CheckCircle className="w-4 h-4 text-primary-600 flex-shrink-0" />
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
                            className="bg-primary-100 text-primary-800 px-3 py-1 rounded-full text-sm font-medium"
                          >
                            {benefit}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-auto">
                      <Link
                        to={product.href}
                        className="inline-flex items-center space-x-2 bg-primary-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-800 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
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
              Nossos tubos são utilizados em uma ampla gama de projetos, 
              desde residenciais até grandes obras industriais.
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
                <div className="bg-primary-500/20 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <application.icon className="w-8 h-8 text-primary-300" />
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