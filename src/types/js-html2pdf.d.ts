declare module 'js-html2pdf' {
  interface Html2PdfOptions {
    filename?: string;
    image?: {
      type?: string;
      quality?: number;
    };
    html2canvas?: {
      scale?: number;
      logging?: boolean;
      dpi?: number;
      letterRendering?: boolean;
    };
    jsPDF?: {
      unit?: string;
      format?: string;
      orientation?: string;
    };
    pagebreak?: {
      mode?: string;
      before?: string;
    };
  }

  class Html2Pdf {
    constructor(element: HTMLElement | null, options?: Html2PdfOptions);
    getPdf(download?: boolean): Promise<any>;
  }

  export default Html2Pdf;
} 