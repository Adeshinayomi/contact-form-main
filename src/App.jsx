import { useEffect, useState } from "react";
import success from './assets/images/icon-success-check.svg'
import "./App.css";

function App() {
  const [values, setValues] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message:''
  });

  const [option, setOption] = useState(null);
  const [isChecked, setIschecked] = useState(false);
  const [error,setError]=useState([])
  const [isvalid, setIsvalid] = useState(false);


function handleSubmit(event) {
    event.preventDefault();
    validate()
    setIsvalid(true)
  }

  const change=(e)=>{
    const {name,value}=e.target
    setValues({...values,
      [name]:value
    })
  }
  const handlechange=(e)=>{
    setOption(e.target.value)
  }
  const changecheck=(e)=>{
    setIschecked(e.target.checked)
  }
  const validate=()=>{
    const error={}

    if(!values.firstName){
      error.firstName='This feild is required'
    }
    if(!values.lastName){
      error.lastName='This feild is required'
    }   
    if(!values.email){
      error.email='This feild is required'
    }
    if(!values.message){
      error.message='This feild is required'
    }
    if(!option){
      error.option='Please select a query type'
    }
    if(!isChecked){
      error.isChecked='To submit this form, please consent to being contacted'
    }
    
    setError(error)
    
  }
  useEffect(()=>{
    if(Object.keys(error).length === 0 && isvalid){
      setValues({
        firstName: "",
        lastName: "",
        email: "",
        message:''
      })
      setOption(null)
      setIschecked(false)
      
      setTimeout(()=>{
        setIsvalid(false)
      },3000)
    }
  },[error])
  return (
    <section className="py-6" role="form">
      {Object.keys(error).length === 0 && isvalid?<div className="w-[80%] md:w-fit mx-auto bg-Grey900 rounded-lg px-6 py-4" role="banner">
        <span className="flex gap-2 text-White text-lg"><img src={success} alt="sucess-icon"/>Message sent</span>
        <p className="text-Grey500">Thanks for completing the form. We'll be in touch soon</p>
      </div>:''}
      <form
        className="grid gap-6 bg-White w-[90%] mx-auto px-6 py-4 rounded-lg md:w-1/2"
        onSubmit={handleSubmit}
      >
        <h1 className="text-3xl font-bold">Contact Us</h1>

        <div className="grid gap-6 md:grid md:grid-cols-2 md:gap-2">
          <div className="grid gap-2">
            <label htmlFor="first-name" className="text-md">
              First Name <span className="text-Green600">*</span>
            </label>
            <input
              className={`border-2 px-2 py-3 rounded-lg hover:border-Green600 focus:outline-none focus:border-Green600 ${error.firstName && 'border-Red'}`}
              type="text"
              id="first-name"
              name="firstName"
              autoComplete="firstName"
              value={values.firstName}
              onChange={change}
            />
            <span className="text-Red">{error.firstName}</span>
          </div>

          <div className="grid gap-2">
            <label htmlFor="last-name" className="text-md">
              Last Name <span className="text-Green600">*</span>
            </label>
            <input
              className={`border-2 px-2 py-3 rounded-lg hover:border-Green600 focus:outline-none focus:border-Green600 ${error.lastName && 'border-Red'}`}
              type="text"
              id="last-name"
              name="lastName"
              autoComplete="lastName"
              value={values.lastName}
              onChange={change}
            />
            <span className="text-Red">{error.lastName}</span>
          </div>
        </div>

        <div className="grid gap-2">
          <label htmlFor="email" className="text-md">
            Email <span className="text-Green600">*</span>
          </label>
          <input
            className={`border-2 px-2 py-3  rounded-lg hover:border-Green600 focus:outline-none focus:border-Green600 ${error.email && 'border-Red'}`}
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            value={values.email}
            onChange={change}
          />
          <span className="text-Red">{error.email}</span>
        </div>

        <fieldset className="grid gap-4">
          <legend className="mb-2">
            Query Type <span className="text-Green600">*</span>
          </legend>

          <div
            className="grid md:flex md:w-full md:gap-2 gap-3"
            htmlFor="general"
          >
            <label
              htmlFor="general"
              className="text-lg font-md w-full flex gap-2 border-2 px-4 py-3 rounded-lg hover:border-Green600 hover:bg-Green200"
            >
              <input
                className="scale-125 accent-Green600"
                type="radio"
                name="enquiry"
                id="general"
                value="general"
                checked={option === 'general'}
                onChange={handlechange}
              />
              General Enquiry
            </label>

            <label
              htmlFor="support"
              className="text-lg font-md w-full flex gap-2 border-2 px-4 py-3 rounded-lg hover:border-Green600 hover:bg-Green200"
            >
              <input
                className="scale-125 accent-Green600"
                type="radio"
                name="enquiry"
                id="support"
                value="support"
                checked={option === 'support'}
                onChange={handlechange}
              />
              Support Request
            </label>
          </div>
          <span className="text-Red">{error.option}</span>
        </fieldset>

        <div className="grid mb-5">
          <label htmlFor="message">
            Message <span className="text-Green600">*</span>
          </label>
          <textarea
            className={`border-2 rounded-lg hover:border-Green600 focus:outline-none focus:border-Green600 ${error.message && 'border-Red'} `}
            name="message"
            id="message"
            rows={"7"}
            cols={"6"}
            value={values.message}
            onChange={change}
          ></textarea>
          <span className="text-Red">{error.message}</span>
        </div>

        <div className="flex gap-4 items-center mb-2">
          <input
            type="checkbox"
            name="check"
            id="check"
            className="accent-Green600"
            checked={isChecked}
            onChange={changecheck}
          />
          <label htmlFor="check">
            I consent to being contacted by the team{" "}
            <span className="text-Green600">*</span>
          </label>
        </div>
        <span className="text-Red">{error.isChecked}</span>
        <button type="submit" className="bg-Green600 rounded-lg p-4 text-White">
          Submit
        </button>
      </form>
    </section>
  );
}

export default App;
