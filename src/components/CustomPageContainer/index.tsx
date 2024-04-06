import React, { useEffect, Suspense, useState, useSyncExternalStore } from 'react';
import { PageContainer, PageLoading } from '@ant-design/pro-components';
import type { PageContainerProps } from '@ant-design/pro-components';
import type { BreadcrumbItemProps } from 'antd';
import useManageRoutes from '@/hooks/useManageRoutes';
const CustomPageContainer = (props: PageContainerProps) => {
  const manageRoutes = useManageRoutes();
  console.log(manageRoutes)
  const { title = '' } = props;
  const breadcrumbItems: BreadcrumbItemProps[] = manageRoutes.map(item => ({
    path: item.pathname,
    name: item.title,
  }));

  return (<Suspense fallback={<PageLoading />}>
    <PageContainer
      title={title}
      breadcrumb={{
        items: breadcrumbItems,
      }}
    >
      {props.children}
    </PageContainer>
  </Suspense>);
}

export default CustomPageContainer;
