import React from 'react';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import type { TooltipProps} from 'antd';

const Index = (props: TooltipProps) => {
  const { title,
    placement = 'top',
    children = null,
    trigger = null,
  } = props;
  return (
    !!title ? <Tooltip
      placement={placement}
      title={title}
      trigger={trigger || "hover"}
    >
      { children || <QuestionCircleOutlined />}
    </Tooltip> : <></>
  )
};
export default Index;
