/**created by panchong in 2024/2/4**/
import {ReactNode} from "react";
import './index.less';

interface FlexProps {
  children: ReactNode | null | string | number | undefined;
  /**
   * 布局排列方向 可输入row column
   */
  direction?: string;
  /**
   * 水平对齐方式 start  center  end  between around
   */
  justify?: string;
  /**
   *  垂直对齐方式 top middle bottom
   */
  align?: string;
  className?: string;
  id?: string;
  wrap?: boolean;
}
const Flex = (props: FlexProps) => {
  const {
    children = null,
    className = '',
    id = '',
    direction = 'row',
    justify = 'start',
    align = 'middle',
    wrap = true,
  } = props;
  return (<div
    className={`${className} flex_${direction}_${justify} flex_vertical_${align} ${!wrap ? 'flex_nowrap' : ''}`}
    id={id}
  >
    {children}
  </div>)
};
export default Flex;
