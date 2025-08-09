import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Star, Plus, Flame, Leaf } from 'lucide-react'
import { menuItems } from '../../data/menuData'
import { useCart } from '../../context/CartContext'

const FeaturedMenu: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  })
  const { addToCart } = useCart()

  // Get popular items from different categories
  const featuredItems = menuItems.filter(item => item.isPopular).slice(0, 6)

  const getSpiceIcon = (level: string) => {
    const flames = {
      'mild': 1,
      'medium': 2,
      'hot': 3,
      'very-hot': 4
    }
    return Array.from({ length: flames[level as keyof typeof flames] || 1 }, (_, i) => (
      <Flame key={i} size={12} className="text-red-500" />
    ))
  }

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      description: item.description
    })
  }

  return (
    <section className="section-padding bg-white" ref={ref}>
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
            <span className="font-medium">Our Specialties</span>
            <div className="w-12 h-0.5 bg-primary-600" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-display mb-4">
            Featured Menu Items
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover our most beloved dishes, crafted with authentic recipes and the finest ingredients
          </p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + (index * 0.1), duration: 0.6 }}
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {item.isPopular && (
                    <span className="bg-primary-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Star size={12} fill="currentColor" />
                      <span>Popular</span>
                    </span>
                  )}
                  {item.isVegetarian && (
                    <span className="bg-green-600 text-white px-3 py-1 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Leaf size={12} />
                      <span>Vegetarian</span>
                    </span>
                  )}
                </div>

                {/* Add to Cart Button */}
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleAddToCart(item)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 p-2 rounded-full shadow-lg hover:bg-white transition-all opacity-0 group-hover:opacity-100"
                >
                  <Plus size={16} />
                </motion.button>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-900 font-display group-hover:text-primary-600 transition-colors">
                    {item.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    {getSpiceIcon(item.spiceLevel)}
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {item.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary-600">
                    ${item.price}
                  </div>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="btn-primary text-sm px-4 py-2"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="text-center"
        >
          <Link
            to="/menu"
            className="btn-primary inline-flex items-center space-x-2"
          >
            <span>View Full Menu</span>
            <Plus size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedMenu
