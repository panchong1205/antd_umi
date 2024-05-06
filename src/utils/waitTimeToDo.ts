export let waitTimeCounter: any = null;
// 延迟执行 duration默认300ms
export const waitTimeToDo = (fn: any, duration = 300) => {
  if (waitTimeCounter) {
    clearTimeout(waitTimeCounter);
    waitTimeCounter = null;
  }
  waitTimeCounter = setTimeout(() => {
    fn?.();
  }, duration);
};


