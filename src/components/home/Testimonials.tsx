import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Quote } from 'lucide-react'
import { testimonials } from '../../data/menuData'

const Testimonials: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={`${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ))
  }

  return (
    <section className="section-padding bg-gray-50" ref={ref}>
      <div className="container-max">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 text-primary-600 mb-4">
            <div className="w-12 h-0.5 bg-primary-600" />
            <span className="font-medium">What Our Customers Say</span>
            <div className="w-12 h-0.5 bg-primary-600" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-display mb-4">
            Customer Testimonials
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Don't just take our word for it - hear what our valued customers have to say about their dining experience
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.6 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8 bg-primary-600 text-white p-3 rounded-full">
                <Quote size={20} />
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4 pt-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-6 leading-relaxed">
                "{testimonial.comment}"
              </p>

              {/* Customer Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-lg text-center border border-gray-100"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 font-display mb-2">4.9/5</div>
              <div className="flex justify-center space-x-1 mb-2">
                {renderStars(5)}
              </div>
              <p className="text-gray-600">Overall Rating</p>
            </div>
            
            <div>
              <div className="text-4xl font-bold text-primary-600 font-display mb-2">2,500+</div>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            
            <div>
              <div className="text-4xl font-bold text-primary-600 font-display mb-2">98%</div>
              <p className="text-gray-600">Would Recommend</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
