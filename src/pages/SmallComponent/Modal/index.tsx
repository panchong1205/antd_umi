import {
  CustomPageContainer,
  CustomModal,
} from '@/components';
import { Button, Upload } from 'antd';
import { useState, useEffect } from 'react';
import {  Flex, ShotScreen } from 'library_pc';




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
        <Upload
          multiple={true}
          beforeUpload={(file, fileList) => {
            console.log(fileList)
            return true
          }}
        >
          <Button>上传文件</Button>
        </Upload>
      </Flex>

      <img src={img} alt=""/>

    </CustomPageContainer>
  )
}
