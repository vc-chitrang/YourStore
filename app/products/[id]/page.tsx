'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import useCartStore from '@/store/cartStore'
import { fetchProductById } from '@/lib/api'

const ProductPage = () => {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const addToCart = useCartStore((state) => state.addToCart)

  useEffect(() => {
    const getProduct = async () => {
      try {
        const response = await fetchProductById(id)
        setProduct(response.data)
      } catch (error) {
        console.error('Error fetching product:', error)
      }
    }

    getProduct()
  }, [id])

  if (!product) return <div>Loading...</div>

  return (
    <>
      <Navbar />
      <div className="container mx-auto mt-10">
        <img src={product.image} alt={product.name} className="w-full h-auto mb-4" />
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-xl font-semibold">${product.price}</p>
        <div className="mt-6">
          <p className="text-lg">{product.description}</p>
        </div>
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-500 text-white px-4 py-2 rounded mt-8"
        >
          Add to Cart
        </button>
      </div>
      <Footer />
    </>
  )
}

export default ProductPage
