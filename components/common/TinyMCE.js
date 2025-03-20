import React, { useRef,useEffect } from 'react';

import { Editor } from '@tinymce/tinymce-react';


export default function App({value,onChange}) {

    const editorRef = useRef(null);

  useEffect(()=>{
    
    
    if(editorRef){
      let val = value || ''
      editorRef?.current?.setContent(val)
    }
  },[value])
//   useEffect(()=>{
// 
//   },[editorRef.current.getContent()])
function onChangee(value,editor){
  onChange(value)
}
  return (

    <>

    <Editor
        // ref={someNewRef}
        onInit={(evt, editor) => editorRef.current = editor}
        onEditorChange={onChangee}

        initialValue={value}

        init={{

        height: 500,
        directionality: 'ltr',
        menubar: false,
        font_size_formats: '8pt 10pt 12pt 14pt 16pt 18pt 24pt 36pt 48pt',
        plugins: [

      'autolink','checklist','export',

           'lists','link','image','charmap','preview','anchor','searchreplace','visualblocks',

           'powerpaste','fullscreen','formatpainter','fontsize','insertdatetime','media','table','help','wordcount'

        ],

        toolbar: 'undo redo | casechange blocks | bold italic backcolor | ' +

           'alignleft aligncenter alignright alignjustify | ' +

           'bullist numlist checklist outdent indent | removeformat | a11ycheck code table help',

        content_style: 'body { font-family:Helvetica,Arial,sans-serif; font-size:14px }',
       
        }}

    />

    {/* <button onClick={log}>Log editor content</button> */}

    </>

  );

}