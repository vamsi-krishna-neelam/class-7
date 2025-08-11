import React,{useState} from 'react' 

export default function Navbar(props) {
    const [text, setText] = useState('Enter the text here');  //we are using the useState hook for to add the text the state of the component
    // text = "new text"; //wrong way to change the text
    // setText("new text"); //correct way to change the text
    const handleUpClick =()=>{
        let a = text.toUpperCase();
        setText(a);
         console.log("UpperCase Clicked"+a);
        
    }
    const handleOnChange =(event)=>{
        setText(event.target.value);
        console.log("Onchange was Clicked");
        
    }
    
return(

    <div claaName="mb-3">
    <h1>{props.heading} </h1>
    <label for="myBox" claaName="form-label">Example textarea{props.heading}</label>
    <textarea className="form-control" 
    value = {text}  //state variable 
    onChange={handleOnChange} 
    id="myBox" rows="10"></textarea>
    <button className = "btn btn-primary" onClick={handleUpClick}>Convert to UpperCase</button>
    </div> 
  )
}
