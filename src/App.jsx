import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Curriculum from './pages/Curriculum'
import Technologies from './pages/Technologies'
import Teachers from './pages/Teachers'
import Career from './pages/Career'
import Projects from './pages/Projects'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Contacts from './pages/Contacts'
import QuizPage from './pages/QuizPage'
import NotFound from './pages/NotFound'

function App() {
  return (
    <div className="app">
      <ScrollToTop />
      {/* Ссылка для тех, кто пользуется клавиатурой: сразу к содержимому, мимо меню */}
      <a href="#main" className="skip-link">Перейти к содержимому</a>
      <Header />
      <main className="main" id="main" tabIndex="-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/curriculum" element={<Curriculum />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/career" element={<Career />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:id" element={<NewsDetail />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/quiz" element={<QuizPage />} />
          {/* Всё остальное — страница 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
