import {
  ProFormText,
} from '@ant-design/pro-components';
import type {ProFormFieldProps } from '@ant-design/pro-components';
import TencentCaptchaItem from '../TencentCaptchaItem';
import {Button, message} from "antd";
import React, {useEffect, useState, useRef} from "react";

const Index = (props: ProFormFieldProps & {
  request?: (v?: any) => void;
  useTencentCaptcha?: boolean;
  verifyMobile?: () => void;
}) => {
  const {
    verifyMobile = () => {}, // 校验是否填写了手机号
    request = () => Promise.resolve(), // 获取验证码请求
    useTencentCaptcha = false, // 是否需要使用腾讯图形验证码
    label = '',
    fieldProps,
    name = 'verifyCode',
    placeholder = '请输入短信验证码',
    rules = [{
      required: true,
      message: '请输入短信验证码！',
    }],
    disabled = false,
    ...rest
  } = props;
  const [startTimer, setStartTimer] = useState(false);
  const [sendDisabled, setSendDisabled] = useState(false);
  const [time, setTime] = useState(60);
  const TencentCaptchaRef = useRef(null);
  useEffect(() => {
    let timeInterval: any = null;
    let times = 60;
    if (startTimer) {
      if (timeInterval) {
        clearInterval(timeInterval);
        timeInterval = null;
      }
      timeInterval = setInterval(() => {
        if (times <= 1) {
          setStartTimer(false);
          setSendDisabled(false);
        } else {
          times --;
          setTime(times);
        }
      }, 1000);
    } else {
      if (timeInterval) {
        clearInterval(timeInterval);
        timeInterval = null;
      }
    }
    return () => {
      if (timeInterval) {
        clearInterval(timeInterval);
        timeInterval = null;
        setStartTimer(false);
        setSendDisabled(false);
        setTime(60);
      }
    }
  }, [startTimer]);
  return (
    <ProFormText
      fieldProps={{
        addonAfter: (
          <>
            <Button
              type="link"
              disabled={startTimer || disabled || sendDisabled}
              onClick={async () => {
                await verifyMobile?.();
                if (!useTencentCaptcha) {
                  setSendDisabled(true);
                  try {
                    await request?.();
                    message.success('短信验证码已发送，请注意查收');
                    setStartTimer(true);
                  } catch(e) {
                    setSendDisabled(false);
                  }
                  return Promise.resolve();
                }
                TencentCaptchaRef?.current?.show?.();
                return Promise.resolve();
              }}
            >{ startTimer ? `${time} 获取验证码` : '获取验证码'}</Button>
            <TencentCaptchaItem
              ref={TencentCaptchaRef}
              onGetCaptcha={async(v) => {
                setSendDisabled(true);
                try{
                  await request?.(v);
                  message.success('短信验证码已发送，请注意查收');
                  setStartTimer(true);
                } catch(e) {
                  setSendDisabled(false);
                }
                return Promise.resolve();
              }}
            />
          </>
        ),
        ...fieldProps,
      }}
      {...rest}
      label={label}
      name={name}
      placeholder={placeholder}
      rules={rules}
    />
  )
}

export default Index;
