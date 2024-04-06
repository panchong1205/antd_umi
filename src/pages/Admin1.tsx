import React from 'react';
import { Button } from 'antd';
import { history } from '@umijs/max';
import { CustomPageContainer } from '@/components';

const Admin1 = () => {
  const toDetail = () => {
    history.push(`/admin/admin1/detail/1`, {test: 1});
  };
  return (
    <CustomPageContainer title="自定义admin1">
    Admin1页面
    <Button onClick={toDetail}>详情</Button>
    </CustomPageContainer>
  )
}
export default Admin1;
