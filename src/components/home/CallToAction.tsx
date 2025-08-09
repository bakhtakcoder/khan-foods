import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Calendar, ShoppingBag, Phone, MapPin } from 'lucide-react'

const CallToAction: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const actions = [
    {
      icon: Calendar,
      title: 'Book a Table',
      description: 'Reserve your table for an unforgettable dining experience',
      link: '/reservations',
      color: 'bg-primary-600 hover:bg-primary-700'
    },
    {
      icon: ShoppingBag,
      title: 'Order Online',
      description: 'Enjoy our delicious food from the comfort of your home',
      link: '/order',
      color: 'bg-secondary-600 hover:bg-secondary-700'
    }
  ]

  return (
    <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-40 h-40 bg-white rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container-max relative z-10" ref={ref}>
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white font-display mb-6"
          >
            Ready to Experience
            <span className="block text-primary-200">Authentic Pakistani Flavors?</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl text-primary-100 max-w-2xl mx-auto"
          >
            Join thousands of satisfied customers who have made Khan Foods their favorite dining destination
          </motion.p>
        </div>

        {/* Action Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {actions.map((action, index) => {
            const Icon = action.icon
            return (
              <motion.div
                key={action.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + (index * 0.1), duration: 0.6 }}
                className="group"
              >
                <Link
                  to={action.link}
                  className={`block ${action.color} text-white p-8 rounded-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl`}
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="bg-white/20 p-4 rounded-xl group-hover:bg-white/30 transition-colors">
                      <Icon size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold font-display">{action.title}</h3>
                      <p className="text-white/80">{action.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Get Started Now</span>
                    <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors">
                      <span className="text-lg">→</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-white font-display mb-4">
                Need Help? Contact Us
              </h3>
              <p className="text-primary-100 mb-6">
                Our friendly staff is here to assist you with reservations, orders, or any questions you may have.
              </p>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-primary-100">
                  <Phone size={20} />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-3 text-primary-100">
                  <MapPin size={20} />
                  <span>123 Main Street, City, State 12345</span>
                </div>
              </div>
            </div>
            
            <div className="text-center md:text-right">
              <div className="inline-flex flex-col space-y-4">
                <Link
                  to="/contact"
                  className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
                >
                  Contact Us
                </Link>
                <Link
                  to="/gallery"
                  className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors"
                >
                  View Gallery
                </Link>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center mt-12 pt-8 border-t border-white/20"
        >
          <p className="text-primary-200 mb-4">Trusted by the community since 2008</p>
          <div className="flex justify-center items-center space-x-8 text-primary-100">
            <div className="text-center">
              <div className="text-2xl font-bold">15+</div>
              <div className="text-sm">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">2,500+</div>
              <div className="text-sm">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold">4.9★</div>
              <div className="text-sm">Average Rating</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CallToAction
