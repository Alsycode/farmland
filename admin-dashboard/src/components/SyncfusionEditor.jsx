import React, { useRef, useEffect } from 'react';
import {
  RichTextEditorComponent,
  Toolbar,
  Image,
  Link,
  HtmlEditor,
  Inject
} from '@syncfusion/ej2-react-richtexteditor';

export default function SyncfusionEditor({ value, onChange }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && value) {
      editorRef.current.value = value;
    }
  }, [value]);

  return (
    <div className="rounded-xl overflow-hidden">
      <RichTextEditorComponent
        ref={editorRef}
        height={420}
        value={value}
      // ✅ REQUIRED FOR material-dark
        change={(e) => onChange(e.value)}
        toolbarSettings={{
          items: [
            'Bold',
            'Italic',
            'Underline',
            'StrikeThrough',
            '|',
            'Formats',
            'Alignments',
            'OrderedList',
            'UnorderedList',
            '|',
            'CreateLink',
            'Image',
            '|',
            'Undo',
            'Redo'
          ]
        }}
      >
        <Inject services={[Toolbar, Image, Link, HtmlEditor]} />
      </RichTextEditorComponent>
    </div>
  );
}
