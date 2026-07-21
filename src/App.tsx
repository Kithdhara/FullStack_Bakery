import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './lib/cart'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Menu } from './pages/Menu'
import { Coffee } from './pages/Coffee'
import { Gallery } from './pages/Gallery'
import { About } from './pages/About'
import { Locations } from './pages/Locations'
import { Contact } from './pages/Contact'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="menu" element={<Menu />} />
            <Route path="coffee" element={<Coffee />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="about" element={<About />} />
            <Route path="locations" element={<Locations />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </CartProvider>
    </BrowserRouter>
  )
}
