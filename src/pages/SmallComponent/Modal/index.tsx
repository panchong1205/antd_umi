import {
  CustomPageContainer,
  CustomModal,
} from '@/components';
import { Button } from 'antd';
import { Flex, FlexAutoSize } from 'pc1205_packages';


export default () => {
  return (
    <CustomPageContainer title="按钮及modal结合">
      <CustomModal
        modalChildren={<div>弹窗内展示的内容body</div>}
      >
        <Button>打开弹窗</Button>
      </CustomModal>
      <Flex direction="row" justify="around" align="middle" gap={10}>
        <Button>eee</Button>
        <Button>eeedddd</Button>
      </Flex>
    </CustomPageContainer>
  )
}
