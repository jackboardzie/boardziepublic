import React, { useState } from "react";
import axios from "axios"
const ContactForm = () => {
  const [msg,setMsg] = useState({})
  const [isSucess,setIsSuccess] = useState(false)
  const [btnText,setBtntext] = useState('Send Message')
  function setval(e){
setMsg({...msg,[e?.target?.name]:e?.target?.value})
  }
  const handleSubmit = async(event) => {
    event.preventDefault();
    setBtntext('Loading...')
    
    let body = msg
    try{
    let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/contact/send`
    let result = await axios.post(url,body)
    result = result?.data
    
    setIsSuccess(true)
  }catch(err){
    
    alert('Sorry an Internal Server Error Occured!')
  }
    // handle form submission logic here
  };

  return (
    <div>
    {!isSucess&&<form className="row y-gap-20 pt-20" onSubmit={handleSubmit}>
      <div className="col-12">
        <div className="form-input">
          <input  onChange={setval} type="text" name="name" required />
          <label htmlFor="name" className="lh-1 text-16 text-light-1">
            Full Name
          </label>
        </div>
      </div>
      <div className="col-12">
        <div className="form-input">
          <input onChange={setval} type="email" name="email" required />
          <label htmlFor="email" className="lh-1 text-16 text-light-1">
            Email
          </label>
        </div>
      </div>
      <div className="col-12">
        <div className="form-input">
          <input onChange={setval} type="text" name="subject" required />
          <label htmlFor="subject" className="lh-1 text-16 text-light-1">
            Subject
          </label>
        </div>
      </div>
      <div className="col-12">
        <div className="form-input">
          <textarea onChange={setval} name="message" required rows="4"></textarea>
          <label htmlFor="message" className="lh-1 text-16 text-light-1">
            Your Message
          </label>
        </div>
      </div>
      <div className="col-auto">
        <button
          type="submit"
          className="button px-24 h-50 -dark-1 bg-blue-1 text-white"
        >
          {btnText} <div className="icon-arrow-top-right ml-15"></div>
        </button>
      </div>
    </form>}
    {isSucess&&<div className="row y-gap-20 mx-auto text-center flex py-44 justify-center text-xl">✅Thanks for Contacting Us!<br/>We will Respond you shortly</div>}
    </div>
  );
};

export default ContactForm;
