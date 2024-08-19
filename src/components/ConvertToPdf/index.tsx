import React, {ReactNode, useEffect} from 'react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import {prop} from "@umijs/utils/compiled/cheerio/lib/api/attributes";

interface CovertToPdfProps{
  container: string; // 传入要转换的容器classname或者id
  filename?: string; // 导出下载的文件名字
  children: ReactNode,
}
const Index = (WrapCom: any) => {
  return function Wrap(props: CovertToPdfProps) {
    const { container, filename = '导出文件' } = props;
    const initial = () => {
      // 页面上container默认width是固定，height自适应，考虑到特殊情况时 单页内容较多 导致内容超出A4纸标准
      // 所以先判断下实际最大高度/宽度是否超过标准的宽高比 如果超过 就等比例调整元素的width 确保元素的宽高比和A4纸一致
      let elements = document.querySelectorAll(container);
      let maxHeight = 0;
      let offsetWidth = 0;
      for (let i = 0; i < elements.length; i++) {
        const item = elements[i];
        offsetWidth = item.offsetWidth;
        if (item.offsetHeight > maxHeight) {
          maxHeight = item.offsetHeight;
        }
      }
      if ((maxHeight / offsetWidth) > (841.89 / 595.28)) {
        const width = (maxHeight / 841.89) * 595.28;
        for (let i = 0; i < elements.length; i++) {
          const item = elements[i];
          item.style.width = `${width}px`;
        }
      }
    }
    const handleCovert = async () => {
      initial();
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
          width: element.offsetWidth,
          height: element.offsetHeight,
          useCORS: true,
        });

        //       //html页面生成的canvas在pdf中图片的宽高
        //       let imgWidth = PDFFile.A4[0]-60; //减去边距宽度
        const imgWidth =  pdf.internal.pageSize.getWidth();
        const imgHeight = +(((imgWidth / element.offsetWidth) * element.offsetHeight).toFixed(2));
        const imgData = canvas.toDataURL('image/png', 2.0);
        pdf.addImage(
          imgData,
          'png',
          0,
          0,
          imgWidth,
          imgHeight,
          undefined,
          'MEDIUM',
        );
        if (i < elements.length - 1) {
          pdf.addPage();
        }
        if (i === elements.length - 1) {
          pdf.save(`${filename}.pdf`);
        }
      }
    }
    return (
      <WrapCom
        onClick={handleCovert}
      >{props.children}</WrapCom>
    )
  }
}
const ConvertButton = (props: { children?: ReactNode; onClick?:() => void}) => {
  return (<div onClick={props.onClick}>
    {props.children || <div />}
  </div>)
}
export default Index(ConvertButton);
