//
import { useMemo, useEffect, useState, ReactNode } from 'react';
import html2canvas from 'html2canvas';
import './lib/mathquill.css';
import katex from 'katex';
import 'katex/dist/katex.css';
import { Flex, FlexAutoSize } from 'pc1205_packages';
import { formulaStructure, formulaStructureText, formulaSymbols, symbolsKey } from './symbol';
import { Button } from 'antd';
import './index.less';
interface FormulaEditorProps{
  width?: string | number;
  height?: string | number;
  downloadName?: string;
}


export default (props: FormulaEditorProps) => {
  const { width = '100%', height = '40px', downloadName = ''} = props;
  const [formulaHtml, setFormulaHtml] = useState<HTMLElement | null | ReactNode>(null);
  const [katexHtml, setKatexHtml] = useState<string>('');

  const MQ = useMemo(() => {
    return MathQuill.getInterface(2); // 初始化
  }, []);
  const formulaField = useMemo(() => {
    return MQ.MathField(formulaHtml, {
      spaceBehavesLikeTab: true, // configurable
      handlers: {
        edit: () => { // useful event handlers
          // mathField.latex(); // simple API
        },
      }
    })
  }, [formulaHtml]);
  const clearMathField = () => {
    formulaField?.focus();
    formulaField?.keystroke('Ctrl-A Del');
  }
  const delMathField = () => {
    formulaField?.keystroke('Backspace');
    formulaField?.focus();
  }

  const formulaInput = (formulaStr: string) => {
    if (formulaField) {
      formulaField.write(formulaStr);
      formulaField.focus();
    }
  }
  const showFormula = () => {
    const res = katex.renderToString(formulaField.latex(), {
      throwOnError: true
    });
    setKatexHtml(res);
  }
  const download = async () => {
    const el:HTMLElement | null = document.getElementById('formula-show');
    const canvas = await html2canvas(el as HTMLElement, {
      scale: 2,
      scrollY: 0,
      scrollX: 0,
      width: el?.offsetWidth,
      height: el?.offsetHeight,
      useCORS: true,
    });
    const imgData = canvas.toDataURL('image/png', 2.0);
    let ele = document.createElement("a")
    ele.style.display = 'none'
    ele.href = imgData
    ele.download = downloadName ? `${downloadName}.png` : `公式${(Math.random() * 10000)?.toFixed(0)}.png`;
    document.querySelectorAll("body")[0].appendChild(ele);
    ele.click();
    ele.remove();
  }
  useEffect(() => {
    const html = document.getElementById('formula-field');
    setFormulaHtml(html);
    // clearMathField();
  }, [])

  return (
    <Flex direction="column" gap={12} className="formula-container" align="top" style={{ width }}>
      <div style={{
        width,
        border: 'solid 1px #f2f2f2',
        borderRadius: '4px',
        color: '#000',
        background: '#fff',
      }}>
        <span
          id="formula-field"
          style={{
            width,
            height,
          }}
          onKeyDown={e => {
            if (e.keyCode === 8 || e.keyCode === 46) { // 删除
              return;
            }
            // e.preventDefault();
          }}
        />
      </div>
      <Flex gap={10}>
        <span>显示公式：</span>
        <FlexAutoSize id="formula-show">
          <div dangerouslySetInnerHTML={{__html: katexHtml}}></div>
        </FlexAutoSize>
        {
          katexHtml && <a onClick={download}>下载</a>
        }
      </Flex>
      <Flex gap={10} className="formula-keyboard">
        {
          formulaStructure?.map((item, index) => (
            <button className="" key={`button${index}`} onClick={() => formulaInput(item)}>
              <img src={formulaStructureText[index]} alt=""/>
            </button>
          ))
        }
        {
          formulaSymbols?.map((item, index) => (
            <button className="" key={`button${index}`} onClick={() => formulaInput(item)}>
              {symbolsKey[index]}
            </button>
          ))
        }
        <button onClick={() => showFormula()}>完成</button>
        <button className="red" onClick={() => clearMathField()}>清空</button>
      </Flex>
    </Flex>
  )
}
