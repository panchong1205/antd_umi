import {
  CustomPageContainer,
  CustomModal,
} from '@/components';
import { Button } from 'antd';

export default () => {
  return (
    <CustomPageContainer title="按钮及modal结合">
      <CustomModal
        modalChildren={<div>弹窗内展示的内容body</div>}
      >
        <Button>打开弹窗</Button>
      </CustomModal>
    </CustomPageContainer>
  )
}
