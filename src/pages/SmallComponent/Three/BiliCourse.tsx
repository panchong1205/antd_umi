/**
 * bili上three.js课程学习案例
 *
 */

import { useEffect } from 'react';
import * as THREE from 'three';

export default () => {
  useEffect(() => {
    const dom = document.getElementById('threeBody');
    if (dom) {
      const scene = new THREE.Scene(); // 建立场景
      scene.background = new THREE.Color( 0xffffff );
      const geometry = new THREE.BoxGeometry( 50, 50, 50 );
      const material = new THREE.MeshBasicMaterial( {
        color: 0x108ff9, //设置材质颜色
        transparent:true,//开启透明
        opacity:0.5,//设置透明度
      });
      const camera = new THREE.PerspectiveCamera(30, dom?.clientWidth / dom?.clientHeight, 1, 3000); // 建立相机
      camera.position.set(200, 200, 200);
      camera.lookAt(0,0,0);//指向mesh对应的位置

      const renderer = new THREE.WebGLRenderer(); // 建立渲染器
      renderer.setSize(dom?.clientWidth, dom?.clientHeight)
      dom.appendChild(renderer.domElement);

      const mesh = new THREE.Mesh( geometry, material );
      // 网格模型位置xyz坐标：0,10,0
      mesh.position.set(0,10,0);
      scene.add(mesh);
      // AxesHelper：辅助观察的坐标系
      const axesHelper = new THREE.AxesHelper(150);
      scene.add(axesHelper);

      renderer.render( scene, camera );
    }
  }, []);
  return (
    <div id="threeBody"></div>
  )
}
