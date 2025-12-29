import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Page/Home'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Blog from './Page/Blog'
import BlogDetailsPage from './Page/BlogDetailsPage'
import ContactUs from './Page/ContactUs'
import NotFound from './components/ErrorPage/NotFound'


const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path="/services" element={<Blog />} />
        <Route path="/services/:slug" element={<BlogDetailsPage />} />
        <Route path='/contact' element={<ContactUs />} />
        {/* <Route path='/services' element={<ServicePage/>} /> */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App