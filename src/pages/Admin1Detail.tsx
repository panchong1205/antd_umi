
import React, { useEffect } from 'react';
import { history, useLocation } from '@umijs/max';
import {Button} from 'antd'
import { CustomPageContainer } from '@/components';

const Admin1Detail = () => {
  const location = useLocation();
  useEffect(() => {
    console.log(location?.state?.test)
  }, [])
  const goBack = () => {
    history.back();
  };
  return (
    <CustomPageContainer>
      Admin1页面详情
      <Button onClick={goBack}>返回</Button>
    </CustomPageContainer>
  )
}
export default Admin1Detail;
