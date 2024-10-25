
import WebGL from 'three/examples/jsm/capabilities/WebGL.js';
const checkWebGL = () => {
  return new Promise((resolve, reject) => {
    if (WebGL.isWebGL2Available()) {
      resolve(true);
    } else {
      const warning = WebGL.getWebGL2ErrorMessage();
      document.getElementById('threeBody')?.appendChild(warning);
      reject(false);
    }
  })
}

export default checkWebGL;
