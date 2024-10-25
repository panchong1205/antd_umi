
import { useEffect } from 'react';
import * as THREE from 'three';

export default () => {
  useEffect(() => {
    const dom = document.getElementById('threeBody');
    if (dom) {
      const scene = new THREE.Scene(); // 建立场景
      scene.background = new THREE.Color( 0xcccccc );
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
  }, []);
  return <div id="threeBody"></div>
}
