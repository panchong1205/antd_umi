export const formatNum = (num: number | string | undefined | null, digit?: number = 0) => {
  if (num === undefined || num === null) {
    return '-';
  }
  let res = Number(Number(num)?.toFixed?.(digit))?.toString();
  let intPart = res?.includes('.') ? res?.split('.')[0] : res;
  let digitPart = res?.includes('.') ? res?.split('.')[1] : '';
  let newInt = '';
  let intLen = intPart?.length;
  if (intLen > 3) {
    // 处理增加千分符
    while (intLen > 0) {
      if (intLen >= 3) {
        newInt = `${intPart.substr(intLen - 3, intLen)}${!!newInt ? ',' : ''}${newInt}`;
        intPart = intPart.substr(0, intLen - 3);
      } else {
        newInt = `${intPart.substr(0, intLen)}${!!newInt ? ',' : ''}${newInt}`;
        intPart = intPart.substr(0, intLen);
      }
      intLen -= 3;
    }
    return `${newInt}${!!digitPart ? '.' : ''}${digitPart}`;
  }
  return Number(num)?.toFixed?.(digit)
};
