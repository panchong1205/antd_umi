import { Modal, ModalProps } from 'antd';
import React, { useState, ReactNode} from "react";

export type customModalProps = ModalProps & {
  modalChildren: ReactNode | any;
  children: ReactNode | any;
  onClick?: () => void;
}
const Index = (WrapCom: any) => {
  return (props: customModalProps) => {
    const { children, modalChildren, ...rest} = props;
    const [open, setOpen] = useState<boolean>(false);
    return (
      <>
        <Modal
          {...rest}
          open={open}
          onCancel={() => setOpen(false)}
        >
          {modalChildren}
        </Modal>
        <WrapCom
          children={children}
          onClick={() => setOpen(true)}
        />
      </>
    );
  };
}

const CustomButton = (props: customModalProps) => {
  const { children, onClick } = props;
  return <div onClick={onClick}>
    {children}
  </div>;
};

export default Index(CustomButton);
