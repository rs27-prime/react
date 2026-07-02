import React, {useState} from 'react'



export default function TextForm(props) {
    const handleUpClick = () =>{
        // console.log("you click on button" + text);  
        let uptext = text.toUpperCase();  
        setText(uptext)
    }
    const handleOnChange = (event) =>{
        // console.log("you click on handleOnChange");    
        setText(event.target.value)
    }
    
    const [text,setText] = useState('Enter text here');
    return (
    <div>
<div className="mb-3">
  <label for="myBox" className="form-label">{props.headline} </label>
  <textarea className="form-control" id="myBox" rows="8" value={text} onChange={handleOnChange}></textarea>
</div>
   <button className="btn btn-primary" onClick={handleUpClick}>Convert to Uppercase</button>
    </div>
  )
}
