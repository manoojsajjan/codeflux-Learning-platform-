import React, { useContext, useState } from 'react'
// import Header from '../Header';
import LandingPage from '../HomepageScreen/LandingPage';
import CodingPage from '../HomepageScreen/CodingPage';
import ImageCod from '../../assets/JavaScript frameworks-rafiki.svg'
import HtmlCod from '../../assets/Website Creator-amico.svg'
import Pycod from '../../assets/Man reading-pana.svg'
import CodJava from '../../assets/Coding-bro.svg'
import Feedback from '../HomepageScreen/Feedback';
import Footer from '../HomepageScreen/Footer';
import ChatBot from '../chatboot/ChatBot'
import UserContext from '../Context';
import dsaImg from '../../assets/dsaimage.jfif'

function Homepage() {
  const { userLearnDetails, loading,isAuth } = useContext(UserContext);

  // const [open, setOpen] = useState(false)

  const width2 = window.outerWidth;


  return (
    <>

      <div className="smallScreen">
        <mark>The Screen is Visible with width more than 250px <br /><br /><hr /><br />Screen Size: {width2}px</mark>
      </div>
      {
         !isAuth || loading ? (
          <h1>hello world</h1>
        ) : (
          <div className="container">
            {/* <Header/>  */}
            <LandingPage />
            <CodingPage
              title="DSA Compiler"
              con="Practice DSA"
              info={<>DSA isn’t just <mark>coding</mark> — it’s the art of <mark>thinking clearly and solving problems</mark> efficiently. .</>}
              path='/dsaLists'
              image={dsaImg}
              learn=""
              progress={userLearnDetails ? userLearnDetails.dsaLearning.length : 0 }
            // poss={{'flexDirection':'row'}}

            />
            <CodingPage
              title="JavaScript Compiler"
              con="Run JavaScript"
              info={<>All The <mark>Logic</mark> That you need to Learn and Practice <mark> JavaScript </mark> will be Accomplished by this <mark> Js Text Editor </mark> .</>}
              path='/editor/javaScript'
              image={ImageCod}
              learn="javascript"
              progress={userLearnDetails ? userLearnDetails.javaScriptLearning : null}
            // poss={{'flexDirection':'row'}}

            />
            <CodingPage
              title="Python Compiler"
              con="Run Python"
              path="/editor/python"
              info={<>Leash out All your <mark> Logic and Understanding</mark> with the Easiest Programming Language <mark>Python</mark> in this Super Easy Web IDE</>}
              image={Pycod}
              poss={{ 'flexDirection': 'row-reverse' }}
              // uniId={"uni"}
              learn="Python"
              progress={userLearnDetails ? userLearnDetails.pythonLearning : null}
            />
            <CodingPage
              title="Dart Compiler"
              path='/editor/dart'
              con="Run Dart"
              info={<><mark>Dart</mark> is a Programming Language <mark>Developed by Google</mark> and it is use with <mark>Flutter </mark>to Create Mobile and Web Application .Embrace your <mark>Knowledge</mark> with <mark>Dart Code Editor</mark></>}
              image={CodJava}
              learn="Dart"
              progress={userLearnDetails ? userLearnDetails.dartLearning : null}
            // poss={{'flexDirection':'row'}}
            />
            <CodingPage
              title="Java Compiler"
              path='/editor/java'
              con="Run Java"
              info={<>This isn’t just <mark>code</mark> — this is <mark>Java.</mark>
                Built for reliability, designed to scale.
                Turning ideas into powerful <mark>applications</mark> every day.
                Created by <mark>James Gosling in 1995.</mark></>}
              image={CodJava}
              learn="java"
              progress={userLearnDetails ? userLearnDetails.javaLearning : null}
            // poss={{'flexDirection':'row'}}
            />
            <CodingPage
              title="C Compiler"
              path='/editor/c'
              con="Run C"
              info={<><mark>C</mark> is a Programming Language <mark>Developed by Dennis Ritchie</mark> and it is use with <mark>Games</mark>to Create Games .Embrace your <mark>Knowledge</mark> with <mark>C Code Editor</mark></>}
              image={CodJava}
              learn="c"
              progress={userLearnDetails ? userLearnDetails.cLearning : null}
            // poss={{'flexDirection':'row'}}
            />
            <CodingPage
              title="R Compiler"
              path='/editor/r'
              con="Run R"
              info={<><mark>R</mark> is a Programming Language <mark>Developed by Ross Lhaka and Robert Genleman</mark> and it is use with <mark>Data Science </mark>to Create Data Visualization and Industry Applications .Embrace your <mark>Knowledge</mark> with <mark>R Code Editor</mark></>}
              image={CodJava}
              learn="R"
              progress={userLearnDetails ? userLearnDetails.rLearning : null}
            // poss={{'flexDirection':'row'}}
            />
            <CodingPage
              title="Real-Time Website Editor"
              path="/editor/html"
              con="Try Web Editor"
              info={<>
                Bored Writing HTML codes in Editor then again and again refreshing Browser for Output?<br />
                <mark>Try</mark> our <mark>Real Time Browser</mark> that Automatically updates the Page as per your Code/Program.
              </>}
              image={HtmlCod}
              // poss={{'flexDirection':'row-reverse'}}
              // uniId={"uni"}
              learn="html"
              progress={2}
            />
            {/* <CodingPage
          title="Image To Code"
          path='/editor/image2text'
          image={ImagCod}
          con="Get Started"
          info={<>
            Turn Your <mark>Image into Reality</mark> with this amazing Feature of <mark>Image to Code</mark> Tool.
          </> */}
            {/* } */}
            {/* // poss={{'flexDirection':'row'}} */}
            {/* /> */}
            {/* <CodingPage
          title="Voice To Code"
          path='/editor/voice2text'
          image={SpeechCod}
          info={<>
            <mark>"Words Speak more than Actions"</mark> let this quote get Install into your life by our latest tool <mark>Voice to Text</mark> feature .
          </>}
          con="Get Started"
          // poss={{'flexDirection':'row-reverse'}}
          uniId={"uni"}
        /> */}

            <Feedback />
            <Footer />


            {/* <div class="ai-helper">
          <div onClick={()=>onClickOpen()} class="ai-icon">💬</div>
          <span class="ai-text">Ask AI for Coding Help</span>
        </div>


        {
          open ? ( */}
            <ChatBot />


          </div>
        )
      }

    </>
  )
}

export default Homepage