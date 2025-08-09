import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Award, Users, Clock, Heart } from 'lucide-react'

const About: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const features = [
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'Only the finest ingredients sourced directly from trusted suppliers'
    },
    {
      icon: Users,
      title: 'Family Tradition',
      description: 'Recipes passed down through generations of Pakistani culinary masters'
    },
    {
      icon: Clock,
      title: 'Fresh Daily',
      description: 'Everything prepared fresh daily with authentic cooking methods'
    },
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every dish crafted with passion and attention to detail'
    }
  ]

  return (
    <section className="section-padding bg-gray-50" ref={ref}>
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center space-x-2 text-primary-600"
              >
                <div className="w-12 h-0.5 bg-primary-600" />
                <span className="font-medium">Our Story</span>
              </motion.div>
              
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-display leading-tight"
              >
                Bringing Pakistan's Rich
                <span className="text-primary-600 block">Culinary Heritage</span>
                to Your Table
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="space-y-4 text-gray-600 leading-relaxed"
            >
              <p>
                Founded in 2008 by the Khan family, our restaurant has been a cornerstone 
                of authentic Pakistani cuisine in the community. What started as a small 
                family dream has grown into a beloved destination for food enthusiasts 
                seeking genuine flavors and warm hospitality.
              </p>
              <p>
                Our master chefs, trained in the traditional cooking methods of Lahore 
                and Karachi, bring decades of experience to every dish. We believe that 
                great food brings people together, creating memories that last a lifetime.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid sm:grid-cols-2 gap-6"
            >
              {features.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + (index * 0.1), duration: 0.6 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="bg-primary-100 p-2 rounded-lg flex-shrink-0">
                      <Icon size={20} className="text-primary-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </motion.div>
                )
              })}
            </motion.div>
          </motion.div>

          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop"
                  alt="Chef preparing food"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=300&h=150&fit=crop"
                  alt="Traditional spices"
                  className="w-full h-32 object-cover rounded-xl shadow-lg"
                />
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="pt-8 space-y-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=300&h=150&fit=crop"
                  alt="Restaurant interior"
                  className="w-full h-32 object-cover rounded-xl shadow-lg"
                />
                <img
                  src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300&h=200&fit=crop"
                  alt="Delicious curry"
                  className="w-full h-48 object-cover rounded-xl shadow-lg"
                />
              </motion.div>
            </div>

            {/* Floating Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600 font-display">15+</div>
                <div className="text-sm text-gray-600">Years of Excellence</div>
              </div>
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-100 rounded-full -z-10" />
            <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-secondary-100 rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
