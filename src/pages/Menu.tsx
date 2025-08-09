import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Filter, Star, Plus, Flame, Leaf } from 'lucide-react'
import { menuItems, menuCategories } from '../data/menuData'
import { useCart } from '../context/CartContext'

const Menu: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [filterOpen, setFilterOpen] = useState(false)
  const [spiceFilter, setSpiceFilter] = useState<string[]>([])
  const [vegetarianOnly, setVegetarianOnly] = useState(false)
  const { addToCart } = useCart()

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesSpice = spiceFilter.length === 0 || spiceFilter.includes(item.spiceLevel)
    const matchesVegetarian = !vegetarianOnly || item.isVegetarian
    
    return matchesCategory && matchesSearch && matchesSpice && matchesVegetarian
  })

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
    <div className="pt-20 lg:pt-24 min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-16">
        <div className="container-max px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display mb-6">
              Our Menu
            </h1>
            <p className="text-xl text-primary-100 mb-8">
              Discover our authentic Pakistani dishes, crafted with traditional recipes and the finest ingredients
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-max px-4 py-12">
        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            {/* Search */}
            <div className="relative flex-1">
              <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {/* Filter Button */}
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 px-4 py-3 rounded-lg transition-colors"
            >
              <Filter size={20} />
              <span>Filters</span>
            </button>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {filterOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-6 pt-6 border-t border-gray-200"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Spice Level Filter */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Spice Level</h4>
                    <div className="space-y-2">
                      {['mild', 'medium', 'hot', 'very-hot'].map(level => (
                        <label key={level} className="flex items-center space-x-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={spiceFilter.includes(level)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSpiceFilter([...spiceFilter, level])
                              } else {
                                setSpiceFilter(spiceFilter.filter(l => l !== level))
                              }
                            }}
                            className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                          />
                          <span className="flex items-center space-x-1">
                            <span className="capitalize">{level.replace('-', ' ')}</span>
                            <div className="flex space-x-0.5">
                              {getSpiceIcon(level)}
                            </div>
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Dietary Filter */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Dietary Options</h4>
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={vegetarianOnly}
                        onChange={(e) => setVegetarianOnly(e.target.checked)}
                        className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                      />
                      <span className="flex items-center space-x-1">
                        <Leaf size={16} className="text-green-600" />
                        <span>Vegetarian Only</span>
                      </span>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {menuCategories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredItems.length} of {menuItems.length} items
          </p>
        </div>

        {/* Menu Items Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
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

                  {/* Quick Add Button */}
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

                  {/* Ingredients */}
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">Main ingredients:</p>
                    <div className="flex flex-wrap gap-1">
                      {item.ingredients.slice(0, 3).map(ingredient => (
                        <span
                          key={ingredient}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {ingredient}
                        </span>
                      ))}
                      {item.ingredients.length > 3 && (
                        <span className="text-xs text-gray-500">
                          +{item.ingredients.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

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
          </AnimatePresence>
        </motion.div>

        {/* No Results */}
        {filteredItems.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-6xl mb-4">🍽️</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No dishes found</h3>
            <p className="text-gray-600 mb-6">
              Try adjusting your search or filters to find what you're looking for
            </p>
            <button
              onClick={() => {
                setSearchTerm('')
                setSelectedCategory('All')
                setSpiceFilter([])
                setVegetarianOnly(false)
              }}
              className="btn-primary"
            >
              Clear All Filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default Menu
