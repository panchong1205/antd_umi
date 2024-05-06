import React, {ReactNode} from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface CovertToPdfProps{
  container: string; // 传入要转换的容器classname或者id
  filename?: string; // 导出下载的文件名字
  children: ReactNode,
}
const Index = (WrapCom: any) => {
  return function Wrap(props: CovertToPdfProps) {
    const { container, filename = '导出文件' } = props;
    const handleCovert = async () => {
      let elements = document.querySelectorAll(container);
      // 用于导出的模版容器 width：height建议为1:1.41
      const PDFFile = { A4: [595.28, 841.89] };
      const pdf = new jsPDF('p', 'pt', PDFFile.A4);
      for (let i = 0; i < elements.length; i++) {
        const element: any = elements[i];
        const canvas = await html2canvas(element as HTMLElement, {
          scale: 2,
          scrollY: 0,
          scrollX: 0,
          useCORS: true,
        });

        //       //html页面生成的canvas在pdf中图片的宽高
        //       let imgWidth = PDFFile.A4[0]-60; //减去边距宽度
        const imgWidth = pdf.internal.pageSize.getWidth();
        let imgHeight =  imgWidth / (element?.offsetWidth / element?.offsetHeight);;
        const imgData = canvas.toDataURL('image/png', 2.0);
        pdf.addImage(
          imgData,
          'png',
          0,
          0,
          imgWidth,
          imgHeight,
          undefined,
          'FAST',
        );
        if (i < elements.length - 1) {
          pdf.addPage();
        }
        if (i === elements.length - 1) {
          pdf.save(`${filename}.pdf`);
        }
      }

      // const pdfUrl = pdf.output('datauristring');
      // setLoading(false);
      // setUrl(pdfUrl);

    }
    return (
      <WrapCom
        {...props}
        onClick={handleCovert}
      />
    )
  }
}
const ConvertButton = (props: CovertToPdfProps) => {
  return <span {...props}>{props.children}</span>;
}
export default Index(ConvertButton);
