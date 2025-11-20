const BASE_URL = 'https://fakestoreapi.com'

export const fetchProducts = async (categories = []) => {
  try {
    if (categories.length === 0) {
      const response = await fetch(`${BASE_URL}/products`)
      return await response.json()
    }
    
    // Fetch products for each selected category
    const promises = categories.map(category =>
      fetch(`${BASE_URL}/products/category/${category}`).then(res => res.json())
    )
    
    const results = await Promise.all(promises)
    // Flatten and remove duplicates
    const allProducts = results.flat()
    const uniqueProducts = Array.from(
      new Map(allProducts.map(item => [item.id, item])).values()
    )
    
    return uniqueProducts
  } catch (error) {
    console.error('Error fetching products:', error)
    throw error
  }
}

export const fetchProductById = async (id) => {
  try {
    const response = await fetch(`${BASE_URL}/products/${id}`)
    return await response.json()
  } catch (error) {
    console.error('Error fetching product:', error)
    throw error
  }
}

export const fetchCategories = async () => {
  try {
    const response = await fetch(`${BASE_URL}/products/categories`)
    return await response.json()
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}
