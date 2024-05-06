import { request } from "@umijs/max";

const exportFile = (
  {
    url = '',
    fileName = '',
    fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
    onDownloadSuccess = () => {},
    params = {},
  }
) => {
  return {
    get() {
      request(`${url}`, {
        method: 'GET',
        params,
        responseType: 'blob',
      }).then(res => {
        let blob = new Blob([res],{ type: fileType }) // for .xlsx files
        let url = window.URL.createObjectURL(blob);
        // 创建a标签
        let ele = document.createElement("a")
        ele.style.display = 'none'
        ele.href = url
        ele.download = fileName;
        document.querySelectorAll("body")[0].appendChild(ele)
        ele.click()
        ele.remove()
        onDownloadSuccess?.();
        // message.success('下载成功');
      }).catch(res => {

      });
    },
    post() {
      request(`${url}`, {
        method: 'POST',
        data: params,
        responseType: 'blob',
      }).then(res => {
        let blob = new Blob([res],{ type: fileType }) // for .xlsx files
        let url = window.URL.createObjectURL(blob);
        // 创建a标签
        let ele = document.createElement("a")
        ele.style.display = 'none'
        ele.href = url
        ele.download = fileName;
        document.querySelectorAll("body")[0].appendChild(ele)
        ele.click()
        ele.remove()
        onDownloadSuccess?.();
        // message.success('下载成功');
      }).catch(res => {

      });
    }
  }
}
export default exportFile;
