import { useEffect } from 'react';
import {
  CustomPageContainer,
} from '@/components';
import * as THREE from 'three';
import WebGL from 'three/examples/jsm/capabilities/WebGL.js';
import './index.less';
export default () => {
  useEffect(() => {
    if (WebGL.isWebGL2Available()) {
      const scene = new THREE.Scene(); // 建立场景
      const dom = document.getElementById('threeBody');
      if (dom) {
        const camera = new THREE.PerspectiveCamera(75, dom?.clientWidth / dom?.clientHeight, 1, 2000); // 建立相机
        const renderer = new THREE.WebGLRenderer(); // 建立渲染器
        renderer.setSize(dom?.clientWidth, dom?.clientHeight)
        dom.appendChild(renderer.domElement);
        camera.position.z = 3;

        const geometry = new THREE.BoxGeometry( 1, 1, 1 );
        const material = new THREE.MeshBasicMaterial( { color: 0x108ff9, wireframe: true } );
        const cube = new THREE.Mesh( geometry, material );
        scene.add( cube );

        function animate() {
          requestAnimationFrame( animate );
          cube.rotation.x += 0.01;
          cube.rotation.y += 0.01;
          renderer.render( scene, camera );
        }
        animate();
      }

    } else {
      const warning = WebGL.getWebGL2ErrorMessage();
      document.getElementById('threeBody')?.appendChild(warning)
    }
  }, []);
  return (
    <CustomPageContainer title="Three.js学习" >
      <div id="threeBody"></div>
    </CustomPageContainer>
  )
}
