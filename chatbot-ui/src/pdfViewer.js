import React from "react";
import { Document, Page } from "react-pdf";

function PdfViewer({ file, page }) {

  return (

    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "black",
      zIndex: 1000
    }}>

      <Document
        file={`http://localhost:8000/pdf/${file}`}
      >

        <Page pageNumber={page} />

      </Document>

    </div>

  );

}

export default PdfViewer;