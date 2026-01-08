// import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
// import About from './components/About';
import React, {useState} from 'react'
import Alert from './components/Alert';

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
// } from "react-router-dom";


function App() {
  const [mode, setMode] = useState('light'); //whether daek  mode is   enable or not
  const [alert, setAlert]=useState(null);

  const showAlert = (message, type)=>{
    setAlert ({
      msg: message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
  },1000);
  }
  
  <TextForm mode={mode} heading="enter text"/>

  const toggleMode = () => {
    if(mode === "light"){
      setMode("dark");
      document.body.style.backgroundColor = "#293342";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  }

  const toggleBlueMode = () => {
    if(mode === "light"){
      setMode("primary");  // or "blue"
      document.body.style.backgroundColor = "#3eb577ff"; // bootstrap blue
      showAlert("Blue mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  }

  return (
  //  <div classNameName='blank'>lovely</div>
  <>
    {/* <Navbar tittle="TextBox"  mode={mode} toggleMode={toggleMode} abouttittle="About Us"/>{setMode} */}
  {/* <Router> */}
    <Navbar tittle="TextBox" mode={mode} toggleMode={toggleMode} enableBlueMode={toggleBlueMode} abouttittle="About Us" />
    <Alert alert={alert}/>

    {/* <Navbar/> */}
    {/* <Navbar title="App" mode={mode}/> */}
 <div className="container my-3">
   {/* <Routes> */}
  {/* <Route path="/about" element={<About />} /> */}
      <TextForm showAlert={showAlert} heading="Enter the text to analyze" mode={mode} />
  {/* <Route path="/" element={<TextForm showAlert={showAlert} heading="Enter the text to analyze" mode={mode} />} /> */}
{/* </Routes> */}
 </div>
{/* </Router> */}
  </>
  );
}

export default App;