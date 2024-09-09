import {
  CustomPageContainer,
  CustomModal,
} from '@/components';
import { Button } from 'antd';
import { useState, useEffect } from 'react';
import {  Flex, ShotScreen } from 'pc1205_packages';



export default () => {
  const [img, setImg] = useState('');
  useEffect(() => {
  }, []);
  return (
    <CustomPageContainer title="按钮及modal结合">
      <Flex gap={10}>
        <CustomModal
          modalChildren={<div>弹窗内展示的内容body</div>}
        >
          <Button>打开弹窗</Button>
        </CustomModal>
        <ShotScreen onGetShot={(s) => {
          setImg(s);
        }}>
          <Button>截屏</Button>
        </ShotScreen>
      </Flex>


      <img src={img} alt=""/>

    </CustomPageContainer>
  )
}
