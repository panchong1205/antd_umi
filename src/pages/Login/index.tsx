import {
  LoginForm,
  ProFormText,
} from '@ant-design/pro-components';
import {
  CustomFormCaptcha,
  TencentCaptchaItem,
} from '@/components';
import { useModel } from '@umijs/max';
import {Button, Form, message} from 'antd';
import React, {useRef} from 'react';
const Index = () => {
  const [form] = Form.useForm();
  const TencentCaptchaRef = useRef(null);
  const { initialState, setInitialState } = useModel('@@initialState');
  return (
    <LoginForm
      form={form}
      logo={null}
      title={<div style={{fontSize: 24}}>用户登录</div>}
      subTitle={''}
      onFinish={async (values) => {
        console.log(values)
        // 登陆时先走滑块验证
        TencentCaptchaRef?.current?.show?.();
        return true;
      }}
      autoFocusFirstInput={false}
      validateTrigger="onBlur"
    >
      <ProFormText
        fieldProps={{
          size: 'large',
          // prefix: <img alt="" src={mobileIcon} width={24} height={24}/>,
        }}
        name="username"
        placeholder="请输用户名"
        rules={[
          {
            required: true,
            message: '用户名不能为空',
          },
        ]}
      />
      <ProFormText
        fieldProps={{
          size: 'large',
          type: 'password',
          // prefix: <img alt="" src={mobileIcon} width={24} height={24}/>,
        }}
        name="password"
        placeholder="请输入密码"
        rules={[
          {
            required: true,
            message: '密码不能为空',
          },
        ]}
      />
      <ProFormText
        fieldProps={{
          size: 'large',
          // prefix: <img alt="" src={mobileIcon} width={24} height={24}/>,
        }}
        name="mobile"
        placeholder="请输入手机号"
        rules={[
          {
            required: true,
            message: '手机号不能为空',
          },
          {
            pattern: /^1\d{10}$/,
            message: '手机号格式错误',
          },
        ]}
      />
      <CustomFormCaptcha
        fieldProps={{
          size: 'large',
          // prefix: <img alt="" src={mobileIcon} width={24} height={24}/>,
        }}
        verifyMobile={async () => {
          return form.validateFields(['mobile']);
        }}
        useTencentCaptcha={true}
        request={(v) => {
          console.log(v)
          // 获取验证码的请求
          return Promise.resolve();
        }}
        name="verifyCode"
        placeholder="请输入验证码"
        rules={[
          {
            required: true,
            message: '验证码不能为空',
          },
        ]}
      />
      <TencentCaptchaItem
        ref={TencentCaptchaRef}
        onGetCaptcha={async(v) => {
          // 登陆
          return true;
        }}
      />
    </LoginForm>
  )
}

export default Index;
