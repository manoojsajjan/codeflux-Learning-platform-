import React, { useState } from 'react'
import LangList from './LangList'
// import voice from '../../assets/image.png'
import axios from 'axios';
import { toast } from 'react-hot-toast';
import copy_icon from '../../assets/copy_icon.gif';
import download_icon from '../../assets/download_logo.png';


function Java() {

  const [code, setCode] = useState('')
  const [output, setOutput] = useState('');

 const handleSubmit = async () => {
  if (!code.trim()) {
    toast.error("Please write Java code");
    return;
  }

  toast.loading('Executing Java code...');

  try {
    const response = await fetch("https://https-github-com-manoojsajjan.onrender.com/runjava", {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: "java", code })
    });

    const data = await response.json();
    toast.remove();

    if (response.ok) {
      setOutput(data.output);
      toast.success("Executed Successfully");
    } else {
      setOutput(data.error);
      toast.error("Compilation / Runtime Error");
    }
  } catch (err) {
    toast.remove();
    toast.error("Server not responding");
    setOutput("Server Error");
    console.error(err);
  }
};


  const clear = () => {
  setOutput('');
  toast.success('Output Cleared');
};


  const copyContent = () => {
    toast.success('Copied')
    navigator.clipboard.writeText(code);
  }

  const codeToFile = () => {
  const blob = new Blob([code], { type: "text/java" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "codofile-java.java";
  toast.success('Downloading Java file...');
  link.click();
};


  return (
    <>
      <div className="voiceContainer">
        <div className="voiceBody wholeeditorBody">
          <div className="leftLang">
            <LangList leftcolorjava="white" />
          </div>
          <div className="PlaygroundMain">
            <div className='runHeaderJS'>
              <div className='jsleftheaderfile jsfile'>
                <mark><h2>index.java</h2></mark>
                <div className='runbtn'>
                  <button className='vbtn'>
                    <img className='voicebtn' onClick={copyContent} src={copy_icon} alt='voice' />
                  </button>
                  <button className='vbtn'>
                    <img className='voicebtn' onClick={codeToFile} src={download_icon} alt='voice' />
                  </button>
                  <button className='btn' onClick={handleSubmit}>RUN</button>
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
  name="java"
  id="java"
  value={code}
  onChange={(e) => setCode(e.target.value)}
  placeholder={`public class Test {
  public static void main(String[] args) {
    System.out.println("Hello Java");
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

export default Java