import React from 'react'
import ReactQuill, { Quill } from "react-quill";
import 'react-quill/dist/quill.snow.css';
import ImageResize from "quill-image-resize-module-react";
import { ImageActions } from '@xeger/quill-image-actions';
import { ImageFormats } from '@xeger/quill-image-formats';

Quill.register("modules/imageResize", ImageResize);
const Align = ReactQuill.Quill.import("formats/align");
Align.whitelist = ["left", "center", "right", "justify"];

Quill.register('modules/imageActions', ImageActions);
Quill.register('modules/imageFormats', ImageFormats);
Quill.register('attributors/style/font', true);
Quill.register('attributors/style/size', true);


const toolbarOptions = [
    ["link", "image", "video"],
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    ["blockquote"],
    [{ list: "ordered" }, { list: "bullet" }],
    [{ color: [] }, { background: [] }],
    [{ align: [] }],
  ]; 
  
  export const formats = [
    "header",
    "font",
    "size",
    "bold",
    "italic",
    "underline",
    "strike",
    "align",
    "blockquote",
    "list",
    "bullet",
    "indent",
    "background",
    "color",
    "link",
    "image",
    "video",
    "width",
  ];




export const QuillEditor = (props) => {

    const quillRef = React.useRef(null);

    const modules = {
        imageActions: {},
        imageFormats: {},
        toolbar: {
          container: toolbarOptions
        },
        imageResize: {
            parchment: Quill.import("parchment"),
            modules: ["Resize", "DisplaySize"],
          },
      };

  return (
    <ReactQuill
       style={{
        ...props.style,
        height: "600px",
        }}
        ref={quillRef}
        formats={formats}
        modules={modules}
        value={props.value}
        onChange={props.onChange}
     />
  )
}
