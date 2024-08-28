
import React, { useState, useEffect } from 'react';
import { CloseCircleOutlined, SearchOutlined } from '@ant-design/icons';
import { Flex, FlexAutoSize } from 'pc1205_packages';
import './index.less';
import { waitTimeToDo } from '@/utils/waitTimeToDo';

export default (props: {
  val?: string;
  onSearch?: (p: {
                name: string;
              }) => void;
}) => {
  const { onSearch = () => {},  val = '' } = props;
  const [ value, setValue] = useState<string>('');
  const [ focus, setFocus] = useState<boolean>(false);
  const onFocus = () => {
    waitTimeToDo(() => setFocus(true));
  }
  const onBlur = () => {
    waitTimeToDo(() => setFocus(false));
  }
  const onChange = (e) => {
    const v = e?.target?.value;
    setValue(v);
    waitTimeToDo(() => onSearch({ name: v }), 500);
  }
  const onClear = () => {
    setValue('');
    onSearch({
      name: '',
    });
  };
  const onConfirm = () => {

  };
  useEffect(() => {
    if (!val) {
      setValue('');
    }
  }, [val]);
  return (
    <Flex className="webSearchInputBox">
      <FlexAutoSize>
        <input
          placeholder="搜索学校"
          value={value}
          type="text"
          onFocus={onFocus}
          onBlur={onBlur}
          onChange={onChange}
        />
      </FlexAutoSize>
      {
        (focus || !!value) ? (
          <button onClick={onClear}>
            <CloseCircleOutlined color="rgba(255, 255, 255, 0.65)"/>
          </button>
        ) : (
          <button onClick={onConfirm}>
            <SearchOutlined color="rgba(255, 255, 255, 0.65)"/>
          </button>
        )
      }
    </Flex>
  )
}
