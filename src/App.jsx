import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Sketch from './components/Sketch.jsx'
import Studio from './components/Studio.jsx'
import Kitchens from './components/Kitchens.jsx'
import ThreeWays from './components/ThreeWays.jsx'
import Process from './components/Process.jsx'
import Enquiry from './components/Enquiry.jsx'
import Project from './components/Project.jsx'
import Areas from './components/Areas.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import QuizModal from './components/QuizModal.jsx'
import useReveal from './hooks/useReveal.js'

export default function App() {
  const [quiz, setQuiz] = useState(false)
  const openQuiz = useCallback(() => setQuiz(true), [])
  const closeQuiz = useCallback(() => setQuiz(false), [])

  useReveal()

  return (
    <>
      <Header onBook={openQuiz} />
      <main>
        <Hero onBook={openQuiz} />
        <Sketch />
        <Studio />
        <Kitchens />
        <ThreeWays onBook={openQuiz} />
        <Process />
        <Enquiry />
        <Project onBook={openQuiz} />
        <Areas />
        <Faq />
      </main>
      <Footer onBook={openQuiz} />
      <QuizModal open={quiz} onClose={closeQuiz} />
    </>
  )
}
