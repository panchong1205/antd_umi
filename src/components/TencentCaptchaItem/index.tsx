import React, {ReactNode, forwardRef, Ref, useImperativeHandle} from "react";

interface TencentCaptchaItemRef{
  show?: () => void;
}
interface TencentCaptchaItemProps{
  onGetCaptcha?: (v: {randStr: string; ticket: string}) => void;
  children?: ReactNode | null | string | number | undefined;
}
const Index = (WrapCom: any) => {
  return forwardRef((props: TencentCaptchaItemProps, ref: Ref<TencentCaptchaItemRef>) => {
    const { onGetCaptcha = () => {} } = props;
    const TencentCaptchaAppId = '';
    const onStartCaptcha = () => {
      const activeCallback = async (res: ICaptchaResult) => {
        // console.log('callback:', res);
        if (res.ret === 0) {
          // 复制结果至剪切板
          const str = `【randstr】->【${res.randstr}】 【ticket】->【${res.ticket}】`;
          const ipt = document.createElement('input');
          ipt.value = str;
          document.body.appendChild(ipt);
          ipt.select();
          document.execCommand('Copy');
          document.body.removeChild(ipt);
          await onGetCaptcha?.({
            randstr: res.randstr,
            ticket: res.ticket,
          });
        }
      }
      const loadErrorCallback = () => {
        const ticket = `terror_1001_${TencentCaptchaAppId}_${Math.floor(new Date().getTime() / 1000)}`;
        activeCallback({
          ret: 0,
          randstr: `@${Math.random().toString(36).substr(2)}`,
          ticket: ticket,
          errorCode: 1001,
          errorMessage: 'jsload_error',
        });
      }

      try {
        const captcha = new TencentCaptcha(TencentCaptchaAppId, activeCallback, {});
        captcha.show();
      } catch (error) {
        loadErrorCallback();
      }
    }
    useImperativeHandle(ref, () => {
      return {
        show: () => onStartCaptcha(),
      }
    })
    return <WrapCom
      {...props}
      onClick={onStartCaptcha}
    />
  })
}
const TencentCaptchaItem = (props: TencentCaptchaItemProps) => {
  return (<div {...props}>
    {props.children ? props.children : <div/> }
  </div>)
};
export default Index(TencentCaptchaItem);
