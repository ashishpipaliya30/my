import React, {useState} from 'react'


export default function TextForm(props) {
    const handleUpClick = () =>{
        // console.log("Uppercase was clicked: " + text);
        let newText=text.toUpperCase();
        setText(newText)
        props.showAlert("converted to Uppercase", "success");
    }
     const handleOnChange = (event)=>{
        // console.log("On Change");
        setText(event.target.value);
        // props.showAlert("first later capitaled", "success");
    }

    const handleLwClick = () =>{
      let newText=text.toLowerCase();
      setText(newText)
      props.showAlert("converted to Lowercase", "success");
    }

    const handleEsprClick = () =>{
      let newText= text.split(/\s+/).join(" ").trim();
      setText(newText)
      props.showAlert("removed extra space", "success");
    }
    
    const handleAlrAllClick = () => {
      setText("");
      props.showAlert("cleared all text", "success");
      
    };
    
    const handleFlcClick = () => {
      setText(text.replace(/\b\w/g, ch => ch.toUpperCase()));
      props.showAlert("first later capitaled", "success");
  // \b = starting position mate, \w = a-z, A-Z, 0-9, _, /g = badha tyect check marse aema thi 1st latter ne capital karse
};

    const [text, setText] = useState ("");
    // setText("new text");
  return (
    <>
      <div className="container" style={{color: props.mode==='dark'?'white':'black'}}>
        <h1 style={{ color: props.mode==='dark'?'white':'black'}}>{props.heading}</h1>
        <div className="mb-3">
        {/* <textarea className="form-control" value={text} onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark'?'rgb(105 117 134)':'white', color: props.mode === 'dark' ? 'white':'black',  border: props.mode === 'dark' ? '1px solid white' : '1px solid black'}} id="myBox" rows="7"></textarea> */}

        <textarea className="form-control" value={text} onChange={handleOnChange} style={{ backgroundColor: props.mode === 'dark' ? 'rgb(105 117 134)' : props.mode === 'primary' ? '#58d9acff' : 'white', color: props.mode === 'dark' || props.mode === 'primary' ? 'white' : 'black', border: props.mode === 'dark' || props.mode === 'primary' ? '1px solid white' : '1px solid black'}} id="myBox" rows="7"></textarea>

        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLwClick}>Convert to Lowecase</button>
        <button className="btn btn-primary mx-2" onClick={handleEsprClick}>Remove Extra Space</button>
        <button className="btn btn-primary mx-2" onClick={handleFlcClick}>First Later Capital</button>
        <button className="btn btn-primary mx-2" onClick={handleAlrAllClick}>Clear All Text</button>
    </div>
    <div className="container my-3" style={{ color: props.mode === 'dark' ? 'white' : 'black' }}>
      <h2>Next summary</h2>
      <p>{text.split(" ").length} words and {text.length} character</p>
      <p>{0.008 * text.split("").length} Minutes read</p>
      <h2>Preview</h2>
      <p>{text.length>0?text: "Enter somthing in the textbox above to preview it here"}</p>
    </div>
    
    </>
  )
}
