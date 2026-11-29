import React, { useState } from 'react'
import LangList from './LangList'
import { toast } from 'react-hot-toast'
import copy_icon from '../../assets/copy_icon.gif'
import download_icon from '../../assets/download_logo.png'

function C() {

  const [code, setCode] = useState('')
  const [output, setOutput] = useState('')

  const handleSubmit = async () => {
    if (!code.trim()) {
      toast.error("Please write C code")
      return
    }

    toast.loading('Please wait while C code is executing...')

    try {
      const response = await fetch("https://https-github-com-manoojsajjan.onrender.com/runc", {
        method: 'POST',
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ code })
      })

      const data = await response.json()
      toast.remove()

      if (response.ok) {
        setOutput(data.output)
        toast.success("Executed Successfully")
      } else {
        setOutput(data.error)
        toast.error("Compilation / Runtime Error")
      }
    } catch (err) {
      toast.remove()
      toast.error("Server not responding")
      setOutput("Error in communication with server")
      console.error("C frontend error:", err)
    }
  }

  const clear = () => {
    setOutput('')
    toast.success('Output Cleared')
  }

  const copyContent = () => {
    navigator.clipboard.writeText(code)
    toast.success('Copied')
  }

  const codeToFile = () => {
    const blob = new Blob([code], { type: "text/x-c" })
    const link = document.createElement("a")
    link.href = URL.createObjectURL(blob)
    link.download = "codofile-c.c"
    toast.success('File is Downloading...')
    link.click()
  }

  return (
    <>
      <div className="voiceContainer">
        <div className="voiceBody wholeeditorBody">
          <div className="leftLang">
            <LangList leftcolorc="white" />
          </div>

          <div className="PlaygroundMain">
            <div className='runHeaderJS'>
              <div className='jsleftheaderfile jsfile'>
                <mark><h2>index.c</h2></mark>
                <div className='runbtn'>
                  <button className='vbtn'>
                    <img
                      className='voicebtn'
                      onClick={copyContent}
                      src={copy_icon}
                      alt='copy'
                    />
                  </button>
                  <button className='vbtn'>
                    <img
                      className='voicebtn'
                      onClick={codeToFile}
                      src={download_icon}
                      alt='download'
                    />
                  </button>
                  <button className='btn' onClick={handleSubmit}>
                    RUN 
                  </button>
                </div>
              </div>

              <div className='jsrightheaderfile jsfile'>
                <mark><p>OUTPUT</p></mark>
                <button className='clear' onClick={clear}>Clear</button>
              </div>
            </div>

            <div className='jsplayground playground'>
              <div className='leftplayground snippet'>
                <textarea
                  className='dartpython'
                  name="c"
                  id="c"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder={`#include <stdio.h>

int main() {
    printf("Hello CodoPlayers!");
    return 0;
}`}
                />
              </div>

              <h1 className="invisible">
                <mark>Output</mark>
              </h1>

              <div className='rightplayground snippet'>
                <p>{output}</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}

export default C
