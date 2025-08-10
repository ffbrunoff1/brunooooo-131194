import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CheckCircle, Shield, Award, Truck, Phone, Mail } from 'lucide-react'

export default function ProductDetail() {
  const { id } = useParams()

  const products = {
    'geotextil': {
      name: 'Geotêxtil',
      category: 'Geossintéticos',
      description: 'Os geotêxteis são materiais amplamente utilizados na engenharia civil e construção, oferecendo soluções eficazes e sustentáveis para uma variedade de aplicações. Feitos a partir de fibras sintéticas ou naturais, esses tecidos permeáveis desempenham um papel fundamental em projetos de reforço estabilização e drenagem.',
      fullDescription: 'São versáteis e podem ser aplicados em diferentes contextos como estradas fundações de edifícios sistemas de drenagem control de erosão e aterros sanitários. Um dos principais benefícios do uso de geotêxteis é a sua capacidade de separar filtrar drenar e proteger materiais dentro de uma estrutura. Ao atuar como uma camada de separação eles ajudam a evitar a mistura de diferentes materiais de solo o que pode comprometer a estabilidade estrutural. Além disso sua capacidade de drenagem permite o fluxo controlado de água reduzindo problemas associados à saturação do solo. Os geotêxteis também são altamente valorizados por suas propriedades ecológicas contribuindo para a redução do uso de recursos naturais e minimizando o impacto ambiental das construções.',
      applications: [
        'Estradas e pavimentação',
        'Fundações de edifícios',
        'Sistemas de drenagem',
        'Controle de erosão',
        'Aterros sanitários',
        'Obras portuárias',
        'Ferrovias'
      ],
      benefits: [
        'Separação eficiente de materiais',
        'Filtração e drenagem controlada',
        'Redução do uso de recursos naturais',
        'Minimização do impacto ambiental',
        'Vida útil longa',
        'Resistência a fatores externos',
        'Facilidade de instalação'
      ],
      specifications: [
        'Material: Fibras sintéticas ou naturais',
        'Permeabilidade: Variável conforme aplicação',
        'Resistência: Alta resistência mecânica',
        'Durabilidade: 20+ anos em condições normais',
        'Normas: ABNT NBR 12553',
        'Certificação: ISO 9001'
      ],
      color: 'accent'
    },
    'geogrelha': {
      name: 'Geogrelha',
      category: 'Geossintéticos',
      description: 'A geogrelha é uma solução inovadora amplamente utilizada em projetos de engenharia civil para reforçar e estabilizar solos. Produzida a partir de polímeros de alta resistência, a geogrelha é uma estrutura bidimensional composta por barras longitudinais e transversais que formam uma malha.',
      fullDescription: 'Sua principal função é aumentar a capacidade de suporte do solo, tornando-a ideal para aplicações em obras como estradas, ferrovias, contensões de encostas e aterros em ambientes desfavoráveis. A instalação da geogrelha proporciona uma redistribuição uniforme das cargas aplicadas sobre o solo, minimizando deformações indesejadas e garantindo a longevidade da infraestrutura construída. Além disso, sua composição resistente às intempéries e produtos químicos assegura durabilidade e eficiência mesmo em condições adversas. Com a crescente demanda por soluções ambientalmente responsáveis, a geogrelha se destaca por ser uma opção sustentável.',
      applications: [
        'Reforço de estradas',
        'Ferrovias',
        'Contenção de encostas',
        'Aterros',
        'Muros de arrimo',
        'Fundações',
        'Obras de terra'
      ],
      benefits: [
        'Aumento da capacidade de suporte',
        'Redistribuição uniforme de cargas',
        'Minimização de deformações',
        'Resistência às intempéries',
        'Sustentabilidade ambiental',
        'Redução de materiais convencionais',
        'Facilidade de instalação'
      ],
      specifications: [
        'Material: Polímeros de alta resistência',
        'Estrutura: Malha bidimensional',
        'Resistência à tração: Variável',
        'Abertura da malha: Conforme projeto',
        'Normas: ABNT NBR 15226',
        'Durabilidade: 50+ anos'
      ],
      color: 'accent'
    },
    'tubo-dreno': {
      name: 'Tubo Dreno',
      category: 'Tubos',
      description: 'O tubo dreno é um componente essencial em projetos de drenagem que oferece eficiência e durabilidade em diversas aplicações. Utilizado amplamente na construção civil e em sistemas agrícolas, o tubo dreno desempenha um papel crucial na condução e escoamento da água.',
      fullDescription: 'Evitando problemas de alagamento e erosão do solo. Projetado para facilitar o transporte da água excedente do solo para áreas mais adequadas, o tubo dreno é fabricado em materiais de alta resistência, garantindo um desempenho confiável e uma longa vida útil. Sua instalação é relativamente simples, mas requer atenção aos detalhes para assegurar a máxima eficácia do sistema de drenagem. O tubo dreno é especialmente valioso em terrenos com histórico de acúmulo de água, onde pode comprometer edificações ou lavouras. Ao remover o excesso hídrico do solo, contribui para um ambiente mais estável e seguro.',
      applications: [
        'Drenagem de terrenos',
        'Sistemas agrícolas',
        'Fundações de edifícios',
        'Campos esportivos',
        'Jardins e paisagismo',
        'Obras viárias',
        'Contenção de encostas'
      ],
      benefits: [
        'Prevenção de alagamentos',
        'Controle de erosão',
        'Melhoria da estabilidade do solo',
        'Fácil instalação',
        'Baixa manutenção',
        'Variedade de diâmetros',
        'Custo-benefício excelente'
      ],
      specifications: [
        'Material: PVC ou PEAD',
        'Diâmetros: 50mm a 300mm',
        'Perfuração: Variável conforme aplicação',
        'Pressão de trabalho: Até 1 MPa',
        'Normas: ABNT NBR 7362',
        'Vida útil: 50+ anos'
      ],
      color: 'primary'
    },
    'eletroduto': {
      name: 'Eletroduto',
      category: 'Tubos',
      description: 'Os eletrodutos são fundamentais em instalações elétricas, garantindo organização e proteção para os fios e cabos que alimentam equipamentos e sistemas. Eles oferecem segurança ao isolar cabos de potencia, evitando curtos-circuitos e possíveis danos que o contato direto pode causar.',
      fullDescription: 'Disponíveis em diversos materiais como aço galvanizado, PVC e alumínio, os eletrodutos podem ser flexíveis ou rígidos, permitindo adaptações conforme a necessidade do ambiente. Utilizados em edificações comerciais, residenciais e industriais, sua versatilidade atende diferentes demandas, desde a condução simples até instalações complexas. A instalação de eletrodutos é essencial para a durabilidade da infraestrutura elétrica. Eles protegem contra umidade, temperaturas extremas e impactos físicos. Para selecionar o eletroduto ideal, é importante considerar fatores como capacidade de carga, durabilidade e facilidade de manutenção.',
      applications: [
        'Instalações residenciais',
        'Edifícios comerciais',
        'Indústrias',
        'Obras públicas',
        'Reformas elétricas',
        'Automação predial',
        'Telecomunicações'
      ],
      benefits: [
        'Proteção contra curtos-circuitos',
        'Organização dos cabos',
        'Proteção contra umidade',
        'Resistência a impactos',
        'Facilidade de manutenção',
        'Atendimento a normas técnicas',
        'Versatilidade de aplicação'
      ],
      specifications: [
        'Materiais: PVC, Aço, Alumínio',
        'Tipos: Flexível e Rígido',
        'Diâmetros: 16mm a 114mm',
        'Temperatura: -5°C a +60°C',
        'Normas: ABNT NBR 15465',
        'Proteção: IP65'
      ],
      color: 'primary'
    }
  }

  const product = products[id]

  if (!product) {
    return (
      <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-primary-900 mb-4">Produto não encontrado</h1>
          <Link to="/produtos" className="text-accent-600 hover:text-accent-700 font-semibold">
            Voltar para produtos
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <section className={`section-padding bg-gradient-to-br ${
        product.color === 'accent' ? 'from-accent-600 to-accent-800' : 'from-primary-900 to-primary-700'
      } text-white`}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link
              to="/produtos"
              className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors duration-300"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para produtos</span>
            </Link>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-medium mb-4 inline-block">
                  {product.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                  {product.name}
                </h1>
                <p className="text-xl text-gray-200 leading-relaxed">
                  {product.description}
                </p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
                <h3 className="text-2xl font-bold mb-6">Solicite seu Orçamento</h3>
                <p className="text-gray-200 mb-6">
                  Entre em contato conosco para receber uma proposta personalizada para seu projeto.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-accent-300" />
                    <span>(11) 99999-9999</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-accent-300" />
                    <span>contato@brunooooo.com.br</span>
                  </div>
                </div>
                <Link
                  to="/#contato"
                  className="inline-block bg-white text-primary-900 px-6 py-3 rounded-lg font-semibold mt-6 hover:bg-gray-100 transition-colors duration-300"
                >
                  Solicitar Orçamento
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary-900 mb-6">
                Descrição Completa
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                {product.fullDescription}
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <Shield className={`w-8 h-8 mx-auto mb-3 ${
                    product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                  }`} />
                  <h4 className="font-semibold text-primary-900">Qualidade</h4>
                  <p className="text-sm text-gray-600">Certificado</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <Award className={`w-8 h-8 mx-auto mb-3 ${
                    product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                  }`} />
                  <h4 className="font-semibold text-primary-900">Durabilidade</h4>
                  <p className="text-sm text-gray-600">Longa duração</p>
                </div>
                <div className="text-center p-6 bg-gray-50 rounded-lg">
                  <Truck className={`w-8 h-8 mx-auto mb-3 ${
                    product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                  }`} />
                  <h4 className="font-semibold text-primary-900">Entrega</h4>
                  <p className="text-sm text-gray-600">Todo o Brasil</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-primary-900 mb-6">
                Especificações Técnicas
              </h2>
              <div className="bg-gray-50 rounded-lg p-6 mb-8">
                <h4 className="font-semibold text-primary-900 mb-4">Dados Técnicos</h4>
                <div className="space-y-3">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ${
                        product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                      }`} />
                      <span className="text-gray-700">{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 mt-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-primary-900 mb-6">
                Aplicações Principais
              </h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {product.applications.map((application, index) => (
                  <div key={index} className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className={`w-4 h-4 flex-shrink-0 ${
                      product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                    }`} />
                    <span className="text-gray-700">{application}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-primary-900 mb-6">
                Principais Benefícios
              </h3>
              <div className="space-y-3">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${
                      product.color === 'accent' ? 'text-accent-600' : 'text-primary-600'
                    }`} />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`section-padding bg-gradient-to-br ${
        product.color === 'accent' ? 'from-accent-600 to-accent-800' : 'from-primary-900 to-primary-700'
      } text-white`}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Interessado no {product.name}?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Nossa equipe está pronta para fornecer todas as informações técnicas 
              e elaborar um orçamento personalizado para seu projeto.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/#contato"
                className="bg-white text-primary-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Solicitar Orçamento
              </Link>
              <Link
                to="/produtos"
                className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-primary-900 transition-all duration-300 transform hover:scale-105"
              >
                Ver Outros Produtos
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}