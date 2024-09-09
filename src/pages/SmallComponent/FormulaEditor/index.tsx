import {
  CustomPageContainer,
  Formula,
} from '@/components';
import {useEffect} from "react";

export default () => {

  useEffect(() => {
  }, []);
  return (
    <CustomPageContainer title="公式编辑器">
      <Formula
        width="600px"
        height="100px"
      />
    </CustomPageContainer>
  )
}
