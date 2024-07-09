import { history, useAccess } from '@umijs/max';
import { Button, Result, Spin } from 'antd';
import React, { useEffect, useState } from 'react';
import originalRoutes from '../../../config/routes';


const Index: React.FC = () => {
  const access = useAccess();
  const [ status, setStatus ] = useState(true);
  useEffect(() => {
    const routes = originalRoutes.filter(item => (!item.access || access[item.access]) && !item.hideInMenu);
    if (routes.length) {
      try {
        routes.forEach(item => {
          const subRoutes = item?.routes?.filter(item => (!item.access || access[item.access]) && !item.hideInMenu);
          if (subRoutes?.length) {
            history.replace(subRoutes[0].path);
            throw Error('');
          }
        })
        history.replace(routes[0].path);
        setStatus(false);
      } catch (e) {

      }
    } else {
      setStatus(false);
    }
  }, []);
  return (
    status ? (
      <Spin />
    ) : (
      <Result
        status="403"
        title="403"
        subTitle="暂无访问权限"
        extra={
          <Button type="primary" onClick={async () => {
            if (localStorage.token) {
              localStorage.clear();
              setTimeout(() => {
                history.replace('/login');
              }, 300);
            } else {
              history.replace('/login');
            }
          }}>
            退出系统
          </Button>
        }
      />
    )
  )
};

export default Index;
