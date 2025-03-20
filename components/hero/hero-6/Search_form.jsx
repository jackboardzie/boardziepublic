// import { useRouter } from 'next/router';
// import React, { Component } from 'react'

// class Cars extends Component {
//   componentDidMount() {
//     const {locale} = this.props
//     window.onload=function(){
//         
//     }
//     let lang = locale
//     
    
//     let script = document.createElement('script');
//     script.setAttribute('id', 'ctEngineEmbed');
//     script.src = "https://ajaxgeo.cartrawler.com/webapp-abe-latest/app-desktop.js";
   
//     document.getElementsByTagName('body')[0].appendChild(script);

//       let newScript = document.createElement('script');
//       newScript.onload = function() {
//         
//         // Your code that depends on the script can go here
//     };
//       let inlineScript = document.createTextNode(`var CT = { ABE: {  Settings: { clientID: "420684",language: "${lang}", theme: { primary: "#051036", secondary: "#ff766a", complimentary: "#ccced1" }, step1: { orientation: "landscape",deeplinkURL:"/booking", strings: { headingText: " " }, hideLabels: true, advancedOptions: { carGroup: false, currency: false, residency: false, email: false, age: false } } } } };`);
//       newScript.setAttribute('id', 'ctEnginePlaceholder');
//       newScript.appendChild(inlineScript); 
//       document.getElementsByTagName('head')[0].appendChild(newScript);
//   }

//   componentWillUnmount () {
//    let ctEngineEmbed = document.getElementById('ctEngineEmbed');
//    let ctEnginePlaceholder = document.getElementById('ctEnginePlaceholder');
//    if (ctEngineEmbed && ctEnginePlaceholder) {
//      ctEngineEmbed.remove(); 
//      ctEnginePlaceholder.remove();
//      
//     }
//   }
  
//   render() {
//     return (
//       <div className="aaz-cars-container justify-top">
//       {/* MAIN SECTION: HERO BANNER */}
//         <div className="az-hero bg-dark-gray bg-center cover no-repeat center relative">
//           {/* SUB SECTION: ENGINE */}
//           <section className="az-engine ph2 pt4-ns pt2">
//             <div className="mw8 center w-100">
//               <div className="az-engine-s1 bg-white-70 near-black pointer relative br2 br--top ph4 pt4">
//                 <div ct-app="ct-app" className="absolute pa2 pa0-ns z-5">
            
//                 </div>
//               </div>
//             </div>
//           </section>
//         </div>

      
        
//         {/* TESTIMONIALS */}
       
//       </div>
//     );
//   }

// }

// export default Cars;
import { useEffect } from 'react';
import { useRouter } from 'next/router';

const Cars = ({ locale }) => {
  const router = useRouter();

  useEffect(() => {
    const lang = locale;
    const script = document.createElement('script');
    script.setAttribute('id', 'ctEngineEmbed');
    script.src = "https://ajaxgeo.cartrawler.com/webapp-abe-latest/app-desktop.js";
  
    document.getElementsByTagName('body')[0].appendChild(script);

    const newScript = document.createElement('script');
    
    const inlineScript = document.createTextNode(`var CT = { ABE: { Settings: { clientID: "599270", language: "${lang}", theme: { primary: "#FFFF00", secondary: "#FFFF00", complimentary: "#FFFF00" }, step1: { orientation: "landscape", deeplinkURL: "https://book.cartrawler.com/?client=599270&tv=331C565A", strings: { headingText: " " }, hideLabels: true, advancedOptions: { carGroup: false, currency: false, residency: false, email: false, age: false } } } } };`);
    newScript.setAttribute('id', 'ctEnginePlaceholder');
    newScript.appendChild(inlineScript);
    document.getElementsByTagName('head')[0].appendChild(newScript);

    return () => {
      const ctEngineEmbed = document.getElementById('ctEngineEmbed');
      const ctEnginePlaceholder = document.getElementById('ctEnginePlaceholder');
      if (ctEngineEmbed && ctEnginePlaceholder) {
        ctEngineEmbed.remove();
        ctEnginePlaceholder.remove();
      }
    };
  }, [locale]);

  return (
    <div className="aaz-cars-container justify-top">
      <div className="az-hero bg-dark-gray bg-center cover no-repeat center relative">
        <section className="az-engine ph2 pt4-ns pt2">
          <div className="mw8 center w-100">
            <div className="az-engine-s1 bg-white-70 near-black pointer relative br2 br--top ph4 pt4">
              <div className="absolute">

              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Cars;
