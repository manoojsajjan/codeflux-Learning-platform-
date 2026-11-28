import React, { useState } from 'react'
// import ImageCoding from '../../assets/JavaScript frameworks-rafiki.svg'
import { NavLink } from 'react-router-dom'

function CodingPage(props) {
    const {setTopics}=useState("")
    localStorage.setItem("python", 0);
    const progress = ((props.progress + 1) / 20) * 100;

    return (
        <>
            <div className="codingContainer container">
                {/* learning progress bar */}
                <h1 className='title'>{props.title}</h1>
                <div className="codingSection" id={props.uniId}
                //  style={props.poss}
                >
                    <div className="codingInfo codingsec">
                        <div className="infoCoding infoDetails">
                            {props.info}
                        </div>
                        <NavLink to={props.path}><button className="btn">{props.con}</button></NavLink>
                        {
                        props.learn!=="" ? (<NavLink to={`learn/${props.learn}`}><button className="btn">Learn {props.learn}</button></NavLink>
                        ):null
                        }
                    </div>
                    <div className="codingimage codingsec">
                        <img
                            src={props.image}
                            alt="image1" className='CodingImg' />
                    </div>
                    <div style={styles.progressContainer}>
                        <div style={{ ...styles.progressBar, width: `${progress}%` }} />
                    </div>
                </div>
            </div>
        </>
    )
}

export default CodingPage


const styles = {
//   container: {
//     maxWidth: '900px',
//     margin: 'auto',
//     padding: '20px',
//     fontFamily: 'Arial',
//   },

//   heading: {
//     textAlign: 'center',
//     marginBottom: '20px',
//   },

  progressContainer: {
    width: '100%',
    height: '10px',
    backgroundColor: '#ddd',
    borderRadius: '10px',
    marginBottom: '20px',
  },

  progressBar: {
    height: '10px',
    backgroundColor: '#4caf50',
    borderRadius: '10px',
    transition: '0.3s',
  },

//   card: {
//     backgroundColor: '#fff',
//     padding: '25px',
//     borderRadius: '10px',
//     boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
//   },

//   title: {
//     marginBottom: '10px',
//     color: '#333',
//   },

//   description: {
//     lineHeight: '1.6',
//     color: '#555',
//   },

//   examplesBox: {
//     marginTop: '20px',
//     backgroundColor: '#f7f7f7',
//     padding: '15px',
//     borderRadius: '8px',
//   },

//   code: {
//     backgroundColor: '#1e1e1e',
//     color: '#00ff90',
//     padding: '12px',
//     borderRadius: '6px',
//     overflowX: 'auto',
//   },

//   buttonContainer: {
//     display: 'flex',
//     justifyContent: 'space-between',
//     marginTop: '25px',
//   },

//   button: {
//     padding: '10px 18px',
//     border: 'none',
//     backgroundColor: '#007bff',
//     color: '#fff',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },

//   practiceButton: {
//     padding: '10px 18px',
//     border: 'none',
//     backgroundColor: '#28a745',
//     color: '#fff',
//     borderRadius: '6px',
//     cursor: 'pointer',
//   },
}

