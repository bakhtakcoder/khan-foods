import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Users, Star, Award, Clock } from 'lucide-react'

const Stats: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })

  const stats = [
    {
      icon: Users,
      number: 2500,
      label: 'Happy Customers',
      suffix: '+'
    },
    {
      icon: Star,
      number: 4.9,
      label: 'Average Rating',
      suffix: '/5',
      decimal: true
    },
    {
      icon: Award,
      number: 15,
      label: 'Years Experience',
      suffix: '+'
    },
    {
      icon: Clock,
      number: 50,
      label: 'Menu Items',
      suffix: '+'
    }
  ]

  return (
    <section className="section-padding bg-primary-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-y-6" />
      </div>

      <div className="container-max relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white font-display mb-4">
            Our Success in Numbers
          </h2>
          <p className="text-xl text-primary-100 max-w-2xl mx-auto">
            These numbers tell the story of our commitment to excellence and customer satisfaction
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + (index * 0.1), duration: 0.6 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl inline-flex items-center justify-center mb-4 group-hover:bg-white/20 transition-all duration-300"
                >
                  <Icon size={32} className="text-white" />
                </motion.div>
                
                <div className="space-y-2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.4 + (index * 0.1), duration: 0.6, type: "spring" }}
                    className="text-4xl md:text-5xl font-bold text-white font-display"
                  >
                    <CountUpNumber
                      end={stat.number}
                      decimal={stat.decimal}
                      inView={inView}
                      delay={0.4 + (index * 0.1)}
                    />
                    {stat.suffix}
                  </motion.div>
                  <p className="text-primary-200 font-medium">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Achievement Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <Award className="text-primary-200 mx-auto mb-3" size={32} />
            <h4 className="text-white font-semibold mb-2">Best Pakistani Restaurant</h4>
            <p className="text-primary-200 text-sm">City Food Awards 2023</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <Star className="text-primary-200 mx-auto mb-3" size={32} />
            <h4 className="text-white font-semibold mb-2">Excellence in Service</h4>
            <p className="text-primary-200 text-sm">Customer Choice Award</p>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20">
            <Users className="text-primary-200 mx-auto mb-3" size={32} />
            <h4 className="text-white font-semibold mb-2">Community Favorite</h4>
            <p className="text-primary-200 text-sm">Local Business Recognition</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// Counter animation component
interface CountUpNumberProps {
  end: number
  decimal?: boolean
  inView: boolean
  delay: number
}

const CountUpNumber: React.FC<CountUpNumberProps> = ({ end, decimal, inView, delay }) => {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return

    const timer = setTimeout(() => {
      const duration = 2000
      const increment = end / (duration / 16)
      let current = 0

      const counter = setInterval(() => {
        current += increment
        if (current >= end) {
          setCount(end)
          clearInterval(counter)
        } else {
          setCount(current)
        }
      }, 16)

      return () => clearInterval(counter)
    }, delay * 1000)

    return () => clearTimeout(timer)
  }, [end, inView, delay])

  return (
    <span>
      {decimal ? count.toFixed(1) : Math.floor(count).toLocaleString()}
    </span>
  )
}

export default Stats
