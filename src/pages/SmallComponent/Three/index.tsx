import { useEffect, useState, useMemo } from 'react';
import { Radio } from 'antd';
import {
  CustomPageContainer,
} from '@/components';
import './index.less';
import checkWebGL from "./checkWebGL";
import Start from './Start';
import DrawLine from './DrawLine';
import Text from './Text';
import Animation from './Animation';
import Study from './BiliCourse';
export default () => {
  const [type, setType] = useState('');
  const typeList = [
    {
      label: '起步',
      component: () => <Start />,
    },
    {
      label: '划线',
      component: () => <DrawLine />,
    },
    {
      label: '文字',
      component: () => <Text />,
    },
    {
      label: '动画',
      component: () => <Animation />,
    },
    {
      label: 'bili',
      component: () => <Study />,
    }

  ];
  useEffect(() => {
    checkWebGL().then(() => {
      setType(typeList[0]?.label);
    })
  }, []);
  const showComponent = useMemo(() => {
    if (!!type) {
      return typeList?.find(item => item.label === type)?.component?.() || <></>;
    }
    return <></>;
  }, [type]);
  return (
    <CustomPageContainer title="Three.js学习" >
      <Radio.Group value={type} buttonStyle="solid" onChange={e => setType(e.target.value)}>
        {
          typeList.map((item, index) => (<Radio.Button key={item.label} value={item.label}>{item.label}</Radio.Button>))
        }
      </Radio.Group>
      {showComponent}
    </CustomPageContainer>
  )
}
