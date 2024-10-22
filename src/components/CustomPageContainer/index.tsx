import React, { useEffect, Suspense, useState, useSyncExternalStore } from 'react';
import { PageContainer, PageLoading } from '@ant-design/pro-components';
import type { PageContainerProps } from '@ant-design/pro-components';
import type { BreadcrumbItemProps } from 'antd';
import { Spin } from 'antd';
const CustomPageContainer = (props: PageContainerProps & { id?: string}) => {
  const { title = '', loading = false, id = '' } = props;
  const breadcrumbItems: BreadcrumbItemProps[] = [];

  return (<Suspense fallback={<PageLoading />}>
    <PageContainer
      title={title}
      breadcrumb={{
        items: breadcrumbItems,
      }}
      id={id}
    >
      <Spin spinning={!!loading}>
        {props.children}
      </Spin>
    </PageContainer>
  </Suspense>);
}

export default CustomPageContainer;
