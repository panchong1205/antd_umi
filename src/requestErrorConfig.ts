import type { RequestOptions } from '@@/plugin-request/request';
import type { RequestConfig } from '@umijs/max';
import { history } from '@umijs/max';
import { message } from 'antd';

interface ResponseDataType{
  data: any;
  code?: string;
  message?: string;
}
// 与后端约定的响应数据格式
interface ResponseStructure {
  data: ResponseDataType;
  config: any;
}

/**
 * @name 错误处理
 * pro 自带的错误处理， 可以在这里做自己的改动
 * @doc https://umijs.org/docs/max/request#配置
 */
export const errorConfig: RequestConfig = {
  // 错误处理： umi@3 的错误处理方案。
  errorConfig: {
    // 错误抛出
    errorThrower: (res) => {
    },
    // 错误接收及处理
    errorHandler: (error: any, opts: any) => {
      if (opts?.skipErrorHandler) {
        throw error;
        return;
      }
    },
  },

  // 请求拦截器
  requestInterceptors: [
    (config: RequestOptions) => {
      // 拦截请求配置，进行个性化处理。
      let url = `/api/benefit${config.url}`;
      if (config.url?.startsWith('http://') || config.url?.startsWith('https://')) {
        url = config.url;
      }
      const Token = localStorage.getItem('token') || '';
      let headers = {};
      if (config.headers) {
        headers = {
          Authorization: Token,
          ...config.headers,
        };
      } else {
        headers = {
          Authorization: Token,
        };
      }
      return {
        ...config,
        url,
        headers,
      };
    },
  ],

  // 响应拦截器
  responseInterceptors: [
    (response) => {
      // 拦截响应数据，进行个性化处理
      const { data, config } = response as unknown as ResponseStructure;
      if (data?.code === 'NO_PERMISSION') {
        // 没有权限时 跳转首页刷新页面
        message.error(data?.message || '该用户没有请求权限');
        setTimeout(() => {
          // window.location.href = '/'
        }, 500);
        return Promise.reject();
      }
      if (data?.code === 'EXPIRED') {
        // 登陆已过期失效 自动跳转回登陆页面
        message.error(data?.message || '登陆已过期');
        localStorage.clear();
        // history.replace('/login');
        return Promise.reject();
      }
      if (data?.code === 'SUCCESS') {
        // 接口返回的成功状态 调用请求时不需要再判断code状态
        return response;
      }
      if (data?.code) {
        // 接口返回的失败状态 统一弹出提示语 调用请求时不需要在处理报错内容
        if (config?.skipErrorHandler) { // 如果设置了跳过报错 则不谈出提示语
          return Promise.reject();
        }
        message.error(data?.message || '请求失败');
        return Promise.reject();
      }
      // 导入文件时返回二进制文件跳过上边判断
      return response;
    },
  ],
};
