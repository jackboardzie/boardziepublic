import { useState } from "react";
import UserContex from "./userContex";
import axios from "axios"
let name;
let Cf=()=>{ };
let cMess;
let cdanger
let cdesc
let mess;
let Danger;
let alertAlt = false;
let yesButton;
let lg=false
let noButton;
let confirmAlt = false;
let desc;
let authenfunc = () => { };
function NoteState(props) {
  const [User, setUser] = useState();
  const [readChanged, setReadChanged] = useState();
  const [isLoggedIn, setLoggedIn] = useState(false);
  // let isLoggedIn = false;
  const setDesc = (value) => {
    desc = value;
  };
  function getDescription() {
    return desc;
  }
  const checkAuth = async (fn, showOtherComp) => {
    if (showOtherComp) {
      authenfunc = fn
      const user = await fn()
      if (user&&user.enrolled) {
        setUser(user.user)
        lg=true
        setLoggedIn(true)
        showOtherComp(true)
      } else {
        setUser(null)
        lg=false
        setLoggedIn(false)
        showOtherComp(true)
      }
    } else {
      const user = await authenfunc()
      if (user&&user.enrolled) {
        setUser(user.user)
        lg = true
        setLoggedIn(true)
      
      } else {
        setUser(null)
        lg=false
        setLoggedIn(false)
      }
    }
  }
  
  const alertFunc = (passFunc) => {

    if (passFunc !== 1) {
      name = passFunc;
    } else {
      if (alertAlt) {
        name(mess, Danger);
      }
    }
  };
  const showAlert = (message, danger) => {
    alertAlt = true;
    mess = message;
    Danger = danger;
    alertFunc(1);
  };
  const Confirm = (message,danger,desc) => {
    return new Promise(resolve => {
      confirmAlt = true;
      cMess = message;
      cdanger = danger;
      cdesc = desc;
      let val = confirmFunc(1);
      yesButton.current.addEventListener('click', () => {
        Cf(cMess, false,cdanger,cdesc);
        resolve(true)
      })
      noButton.current.addEventListener('click', () => {
        Cf(cMess, false,cdanger,cdesc);
        resolve(false)
      })
    })
    // 
  };
  let tempvalue = false;
  const checkIsRead=async ()=>{
    
    try{
    const url = `${process.env.NEXT_PUBLIC_SERVER_URL}/api/v1/contact/isNew`
    let authorization = localStorage.getItem('authorization')
    let res = await axios.get(url,{headers:{authorization}})
    
    if(res.data.status==='success'){
      
      setReadChanged(true)
    }else{
      setReadChanged(false)
    }
    }catch(err){
      setReadChanged(false)
      
    }
  }
  const confirmFunc = async (passFunc, yesRef, noRef) => {
    if (passFunc !== 1) {
      Cf = passFunc;
      yesButton = yesRef
      noButton = noRef

    } else {
      if (confirmAlt) {
        Cf(cMess, true);
      }
    }
    return tempvalue
  }

  return (
    <UserContex.Provider
      value={{ isLoggedIn,lg, Confirm,readChanged,checkIsRead, setReadChanged,confirmFunc, authenfunc, User, showAlert, alertFunc, checkAuth }}
    >
      {props.children}
    </UserContex.Provider>
  );
}
export default NoteState;
