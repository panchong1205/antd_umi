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

export function formatNumber(num: number | string): string {
  // 将数字处理成带k、w字符串
  const n = Number(num);
  if (isNaN(n) || n === 0) return '0';
  if (n >= 1e8) {
    return (n / 1e8).toFixed(1).replace(/\.0$/, '') + '亿';
  }
  if (n >= 1e4) {
    return (n / 1e4).toFixed(1).replace(/\.0$/, '') + 'w';
  }
  if (n >= 1e3) {
    return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'k';
  }
  return n.toString();
}
export function formatTimeAgo(time: string | number | Date): string {
  // 将时间处理成 几分钟前几天前等
  const now = Date.now();
  const date = typeof time === 'number'
    ? time
    : typeof time === 'string'
      ? new Date(time).getTime()
      : time.getTime();
  const diff = Math.floor((now - date) / 1000); // 秒差

  if (diff < 60) return "刚刚";
  if (diff < 3600) return `${Math.floor(diff / 60)}分钟前`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}小时前`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}天前`; // 7天内
  return new Date(date).toLocaleDateString(); // 超过7天返回日期
}
