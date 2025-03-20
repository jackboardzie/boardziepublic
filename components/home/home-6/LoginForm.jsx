import Link from "next/link";
import { useContext, useState } from "react";
import axios from "axios"
import userContex from "../../../Context/userContex";
import { useRouter } from "next/router";
const LoginForm = ({host}) => {
  const i = useContext(userContex)
  const router = useRouter()
  const [email, setEmail] = useState()
  const [pass, setPass] = useState()
  const loginFunc = async (e) => {
    e.preventDefault()
    
    try{
      const data = {
        email,
        password:pass
      }
      
      
        let url = `${host}/api/v1/users/login`
        let res = await axios.post(url,data)
        res = res.data
        
        localStorage.setItem('authorization',res.authToken)
        await i.checkAuth()
        router.push('/dashboard/db-dashboard')

    }catch(err){
      
      if(err?.response?.status===404){
        return alert("Can't find the Server")
      }
      err.response?alert(err.response.data.message):alert('Internal Server Error Occured')
    }
  }
  return (
    <form onSubmit={loginFunc} className="row y-gap-20">
      <div className="col-12">
        <h1 className="text-22 fw-500">Welcome back</h1>
        <p className="mt-10">
          Don&apos;t have an account yet?{" "}
          <Link href="/others-pages/signup" className="text-blue-1">
            Sign up for free
          </Link>
        </p>
      </div>

      <div className="col-12">
        <div className="form-input ">
          <input type="text" required onChange={(e)=>{setEmail(e.target.value)}}/>
          <label className="lh-1 text-14 text-light-1">Email</label>
        </div>
      </div>

      <div className="col-12">
        <div className="form-input ">
          <input type="password" min={8} required onChange={(e)=>{setPass(e.target.value)}}/>
          <label className="lh-1 text-14 text-light-1">Password</label>
        </div>
      </div>

      <div className="col-12">
        <button
          type="submit"
          href="#"
          className="button py-20 -dark-1 bg-blue-1 text-white w-100"
        >
          Sign In <div className="icon-arrow-top-right ml-15" />
        </button>
      </div>
      {/* End .col */}
    </form>
  );
};

export default LoginForm