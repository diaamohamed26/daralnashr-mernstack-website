import React from 'react'
import Hero from '../components/Hero'
import Books from '../components/Books'
import Categories from '../components/Categories'
import About from '../components/About'
import Testimonials from '../components/Testimonials'

function Home() {
  return (
    <div>
      <Hero />
      <Books />
      <Categories />
      <About />
      <Testimonials />
    </div>
  )
}

export default Home
