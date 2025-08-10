import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Target, Eye, Users, Award, TrendingUp } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: CheckCircle,
      title: 'Qualidade Garantida',
      description: 'Materiais de alta performance testados e certificados para máxima durabilidade.'
    },
    {
      icon: Target,
      title: 'Foco em Resultados',
      description: 'Soluções personalizadas que atendem às necessidades específicas de cada projeto.'
    },
    {
      icon: Users,
      title: 'Equipe Especializada',
      description: 'Profissionais experientes prontos para orientar na escolha dos melhores produtos.'
    },
    {
      icon: Award,
      title: 'Excelência Reconhecida',
      description: 'Referência no mercado com histórico comprovado de sucesso em projetos diversos.'
    }
  ]

  const values = [
    {
      icon: Target,
      title: 'Nossa Missão',
      description: 'Fornecer materiais de construção civil de alta qualidade, contribuindo para o desenvolvimento de projetos mais seguros, duráveis e eficientes.',
      color: 'from-accent-500 to-accent-700'
    },
    {
      icon: Eye,
      title: 'Nossa Visão',
      description: 'Ser a referência nacional em geossintéticos e tubos para construção, reconhecidos pela inovação e excelência no atendimento.',
      color: 'from-primary-600 to-primary-800'
    },
    {
      icon: TrendingUp,
      title: 'Nossos Valores',
      description: 'Compromisso com a qualidade, inovação constante, sustentabilidade ambiental e relacionamento duradouro com nossos clientes.',
      color: 'from-accent-600 to-primary-700'
    }
  ]

  return (
    <section id="sobre" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold gradient-text mb-6">
            Sobre a Brunooooo
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Há mais de uma década no mercado, somos especialistas em fornecer materiais 
            de alta qualidade para a construção civil, com foco em geossintéticos e tubos 
            que transformam projetos em realidades duradouras.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-bold text-primary-900 mb-6">
              Inovação e Tecnologia de Ponta
            </h3>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Nossa expertise em geossintéticos e sistemas de tubulação permite que oferecemos 
              soluções completas e personalizadas para cada tipo de projeto. Trabalhamos com 
              os melhores fornecedores do mercado para garantir produtos que atendem aos mais 
              rigorosos padrões de qualidade e segurança.
            </p>
            
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-start space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="bg-accent-100 p-2 rounded-lg">
                    <feature.icon className="w-6 h-6 text-accent-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary-900 mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="bg-gradient-to-br from-primary-900 to-accent-700 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full -ml-12 -mb-12"></div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-6">Por que escolher a Brunooooo?</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-accent-300" />
                    <span className="text-lg">Produtos certificados e testados</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-accent-300" />
                    <span className="text-lg">Entrega rápida em todo o país</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-accent-300" />
                    <span className="text-lg">Suporte técnico especializado</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-accent-300" />
                    <span className="text-lg">Preços competitivos</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="w-6 h-6 text-accent-300" />
                    <span className="text-lg">Garantia de qualidade</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              <div className={`bg-gradient-to-r ${value.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}