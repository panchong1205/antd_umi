import React from 'react';
import { QuestionCircleOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
import type { TooltipProps} from 'antd';

const Index = (props: TooltipProps) => {
  const { title, placement } = props;
  return (
    <Tooltip
      placement={placement}
      title={title}
      trigger="hover"
    >
      <QuestionCircleOutlined />
    </Tooltip>
  )
};
export default Index;
