import { request as Request } from "@umijs/max";

export const downloadFileByBlob = (
  {
    fileName = '',
    fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
    blobParts = null,
    onDownloadSuccess = () => {},
  }
) => {
  if (!blobParts) {
    return;
  }
  let blob = new Blob([blobParts],{ type: fileType }) // for .xlsx files
  let url = window.URL.createObjectURL(blob);
  // 创建a标签
  let ele = document.createElement("a")
  ele.style.display = 'none'
  ele.href = url
  ele.download = fileName;
  document.querySelectorAll("body")[0].appendChild(ele);
  ele.click();
  ele.remove();
  onDownloadSuccess?.();
}

const exportFile = {
  request: (
    {
      url = '',
      fileName = '',
      fileType = '',
      onDownloadSuccess = () => {},
      params = {},
      method = '',
    }
  ) => {
    Request(`${url}`, {
      method,
      params,
      responseType: 'blob',
    }).then(res => {
      downloadFileByBlob({
        fileName,
        fileType,
        blobParts: res,
        onDownloadSuccess,
      })
      // message.success('下载成功');
    }).catch(res => {

    });
  },
  getExcel: (
    {
      url = '',
      fileName = '',
      onDownloadSuccess = () => {},
      params = {},
    }
  ) => {
    this.request({
      url,
      fileName,
      fileType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
      onDownloadSuccess,
      params,
      method: 'GET',
    })
  },
  postExcel: (
    {
      url = '',
      fileName = '',
      onDownloadSuccess = () => {},
      params = {},
    }
  ) => {
    this.request({
      url,
      fileName,
      fileType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=utf-8',
      onDownloadSuccess,
      params,
      method: 'POST',
    })
  },
  getWord: (
    {
      url = '',
      fileName = '',
      onDownloadSuccess = () => {},
      params = {},
    }
  ) => {
    this.request({
      url,
      fileName,
      fileType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document;charset=utf-8',
      onDownloadSuccess,
      params,
      method: 'GET',
    })
  }
}
export default exportFile;
