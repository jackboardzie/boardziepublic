import react, { useContext, useRef } from "react";
import { useEffect, useState } from "react";
import userContex from "../../Context/userContex";
export default function Alert() {
  const [showAlert, setShowAlert] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState(false);
  const [cMessage, setConfirmMessage] = useState('');
  const [Danger, setDanger] = useState(false);
  const [trueValue, setTrueValue] = useState(false);
  const i = useContext(userContex);
  const noRef = useRef()
  const yesRef = useRef()
  function TrueResult() {
    return trueValue;
  }
  const passFunc = (message, danger = false, time = 4000) => {
    if (danger) {
      setDanger(true);
    } else {
      setDanger(false);
    }
    setMessage(message);
    setShowAlert(true);
    setTimeout(() => {
      setShowAlert(false);
    }, time);
  };
  function getResult() {
    i.getResult(trueValue)
  }
  const ConfirmFunc = (message, show) => {
    if (show) {
      setConfirmMessage(message);
      setShowConfirm(true);
    } else {
      setShowConfirm(false);
    }
  };


  useEffect(() => {
    i.alertFunc(passFunc);
    i.confirmFunc(ConfirmFunc, yesRef, noRef);
  }, []);
  return (
    <div>
      <div
        className={`p-3  ${showAlert ? "-translate-y-1" : "-translate-y-52"
          } fixed duration-150 w-full top-0  flex justify-center`} style={{zIndex:1100}}
      >
        <div
          className={`box BoxShadow bg-gradient-to-r ${Danger ? "from-blue-500 to-pink-500" : "from-blue-500 to-green-500"
            } mx-auto rounded-lg text-center  px-20 py-4 text-white font-semibold`}
          dangerouslySetInnerHTML={{ __html: message }}
          style={{zIndex:1100}}
        ></div>
      </div>
      <div
        className={`pt-3 py-1  ${!showConfirm ? "-translate-y-52" : "-translate-y-1"
          } fixed duration-150 w-full top-0 z-50 flex justify-center`}  style={{display:'none !important',zIndex:1100}}
      >
        <div className="box BoxShadow z-30 bg-gradient-to-r from-blue-500 to-pink-500 mx-auto rounded-lg text-center  px-20 py-4 text-white font-semibold">
          <div
            className={`text-white font-semibold`}
            dangerouslySetInnerHTML={{ __html: cMessage }}
          ></div>
          <div className="flex justify-center mt-3">
            <button ref={yesRef} onClick={() => TrueResult()} className="blueBtn">Yes</button>
            <button ref={noRef} onClick={() => TrueResult()} className="ml-2 blueBtn">No</button>
          </div>

        </div>
      </div>
    </div>
  );
}
