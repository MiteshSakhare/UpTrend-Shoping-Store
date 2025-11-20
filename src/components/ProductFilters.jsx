import React, { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { fetchCategories } from '../services/api'

const ProductFilters = ({ onSortChange, currentSort }) => {
  const [categories, setCategories] = useState([])
  const [selectedCategories, setSelectedCategories] = useState([])
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    loadCategories()
    loadFiltersFromURL()
  }, [])

  const loadCategories = async () => {
    try {
      const data = await fetchCategories()
      setCategories(data)
    } catch (error) {
      console.error('Failed to load categories:', error)
    }
  }

  const loadFiltersFromURL = () => {
    const params = new URLSearchParams(location.search)
    const categoriesParam = params.get('categories')
    
    if (categoriesParam) {
      setSelectedCategories(categoriesParam.split(','))
    }
  }

  const handleCategoryChange = (category) => {
    let newSelected
    
    if (selectedCategories.includes(category)) {
      newSelected = selectedCategories.filter(c => c !== category)
    } else {
      newSelected = [...selectedCategories, category]
    }
    
    setSelectedCategories(newSelected)
    updateURL(newSelected)
  }

  const updateURL = (categories) => {
    if (categories.length > 0) {
      navigate(`/?categories=${categories.join(',')}`)
    } else {
      navigate('/')
    }
  }

  const handleClearFilters = (e) => {
    e.currentTarget.blur() // Fix blur issue
    setSelectedCategories([])
    navigate('/')
  }

  return (
    <aside className="filter-container">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center gap-3">
        <div className="flex-grow-1 w-100">
          <h2 className="filter-title mb-3">
            <i className="bi bi-funnel me-2"></i>
            Filter & Sort
          </h2>
          <div className="filter-chips-container">
            {categories.map((category) => (
              <label
                key={category}
                className={`filter-chip ${selectedCategories.includes(category) ? 'active' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => handleCategoryChange(category)}
                />
                {category}
              </label>
            ))}
            
            {selectedCategories.length > 0 && (
              <button
                type="button"
                className="clear-filters-btn"
                onClick={handleClearFilters}
              >
                <i className="bi bi-x-circle me-1"></i>
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="sort-container">
          <label htmlFor="sort-select" className="text-nowrap mb-0">
            <i className="bi bi-sort-down me-2"></i>
            <strong>Sort:</strong>
          </label>
          <select
            id="sort-select"
            className="sort-select"
            value={currentSort}
            onChange={(e) => {
              e.currentTarget.blur() // Fix blur issue
              onSortChange(e.target.value)
            }}
          >
            <option value="default">Default</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>
    </aside>
  )
}

export default ProductFilters
