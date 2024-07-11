import {
  CustomPageContainer,
  ConvertToPdf,
} from '@/components';
import { Button } from 'antd';
import './index.less';

export default () => {
  return (
    <CustomPageContainer title="前端导出pdf文件">
      <ConvertToPdf container=".pdfContainer" filename="导出的pdf文件名">
        <Button>导出</Button>
      </ConvertToPdf>
      <div className="pdfContainer">
        <h3>jsPDF</h3>
        A library to generate PDFs in JavaScript.
        You can catch me on twitter: @MrRio or head over to my company's website for consultancy.
        jsPDF is now co-maintained by yWorks - the diagramming experts.
      </div>
      <div className="pdfContainer">
        <h3>html2canvas</h3>
        JavaScript HTML renderer
        The script allows you to take "screenshots" of webpages or parts of it, directly on the users browser. The screenshot is based on the DOM and as such may not be 100% accurate to the real representation as it does not make an actual screenshot, but builds the screenshot based on the information available on the page.
      </div>
    </CustomPageContainer>
  )
}
