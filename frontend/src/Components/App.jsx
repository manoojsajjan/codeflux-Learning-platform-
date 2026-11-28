import React, { createContext, useContext } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Register from './Screens/Register'
import Login from './Screens/Login'
import Voice2Text from './Editor/Voice2Text'
import Image2Text from './Editor/Image2Text'
import Python from './Editor/Python'
import Html from './Editor/Html'
import Dart from './Editor/Dart'
import JavaScript from './Editor/Javascript'
import Homepage from './Screens/Homepage'
import Header from './Header'
import { Toaster } from 'react-hot-toast'
import Java from './Editor/Java'
import C from './Editor/C'
import R from './Editor/R'
import PythonLearning from './LanguageLearning/PythonLearning/PythonLearning'
import JavaScriptLearning from './LanguageLearning/JavaScriptLearning/JavaScriptLearning'
import JavaLearning from './LanguageLearning/JavaLearning/JavaLearning'
import DartLearning from './LanguageLearning/Dartlearning/DartLearning'
import CLearning from './LanguageLearning/CLearning/CLearning'
import RLearning from './LanguageLearning/RLearning/RLearning'
import WebDevLearning from './LanguageLearning/WebDevLearning/WebDevLearning'
import PracticePage from './LearningTests/PythonTests/PythonTests'
import Admin from './Admin'
import ChatBot from './chatboot/ChatBot'
import UserContext from './Context'
import Leaderboard from './LeadBoard/LeadBoard'
import DSAPage from './DsaLists/DsaLists'
import DsaExecutor from './DsaExecuter/DsaExecuter'
import LearningGuide from './LearningGuide/LearningGuide'
import About from './About/About'
import Contact from './Contact/Contact'
import NotFound from './NotFound/NotFound'
import ForgotPassword from './ForgetPassword/ForgetPassword'

export const UsedContext = createContext()

function App() {

  const { isAuth, isAdmin } = useContext(UserContext)

  return (
    <>
      <div>
        <Toaster
          position='top-center'
          toastOptions={{
            success: {
              theme: {
                primary: '#4aed88'
              }
            }
          }}
        />
      </div>

      <BrowserRouter>

        {!isAdmin && <Header />}

        <Routes>

          {/* Home Route */}
          <Route
            path='/'
            element={
              isAuth
                ? (isAdmin ? <Admin /> : <Homepage />)
                : <Login />
            }
          />

          {/* Auth */}
          <Route path='/login' element={<Login />} />
          <Route path='/register' element={<Register />} />
          <Route path='/forget-pass' element={<ForgotPassword />} />

          {/* Pages */}
          <Route path='/learningGuid' element={<LearningGuide />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/leadboard' element={<Leaderboard />} />

          {/* DSA */}
          <Route path='/dsaLists' element={<DSAPage />} />
          <Route path='/dsaQuestion/:did' element={<DsaExecutor />} />

          {/* Admin */}
          <Route path='/admin' element={<Admin />} />

          {/* ChatBot */}
          <Route path='/chatbot' element={<ChatBot />} />

          {/* Editors */}
          <Route path='/editor/python' element={<Python />} />
          <Route path='/editor/javascript' element={<JavaScript />} />
          <Route path='/editor/html' element={<Html />} />
          <Route path='/editor/css' element={<Html />} />
          <Route path='/editor/dart' element={<Dart />} />
          <Route path='/editor/java' element={<Java />} />
          <Route path='/editor/c' element={<C />} />
          <Route path='/editor/r' element={<R />} />
          <Route path='/editor/voice2text' element={<Voice2Text />} />
          <Route path='/editor/image2text' element={<Image2Text />} />

          {/* Learning */}
          <Route path='/learn/python' element={<PythonLearning />} />
          <Route path='/learn/javascript' element={<JavaScriptLearning />} />
          <Route path='/learn/html' element={<WebDevLearning />} />
          <Route path='/learn/dart' element={<DartLearning />} />
          <Route path='/learn/java' element={<JavaLearning />} />
          <Route path='/learn/c' element={<CLearning />} />
          <Route path='/learn/r' element={<RLearning />} />

          {/* Tests */}
          <Route path='/test/:lang/:id' element={<PracticePage />} />

          {/* 404 */}
          <Route path='*' element={<NotFound />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App