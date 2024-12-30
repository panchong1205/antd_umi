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
      //BoxGeometry：长方体
      const boxGeometry = new THREE.BoxGeometry( 20, 20, 20 );
      // SphereGeometry：球体
      const sphereGeometry = new THREE.SphereGeometry(30);
      // CylinderGeometry：圆柱
      const cylinderGeometry = new THREE.CylinderGeometry(20,40,70);
      // PlaneGeometry：矩形平面
      const planeGeometry = new THREE.PlaneGeometry(80,50);
      // CircleGeometry：圆形平面
      const circleGeometry = new THREE.CircleGeometry(20);
      const geometry = [boxGeometry, sphereGeometry, cylinderGeometry, planeGeometry, circleGeometry]; // 上述定义的几个图形
      const material = new THREE.MeshBasicMaterial( {
        color: 0x108ff9, //设置材质颜色
        transparent: false,//开启透明
        // opacity:0.5,//设置透明度
      });
      const camera = new THREE.PerspectiveCamera(30, dom?.clientWidth / dom?.clientHeight, 1, 3000); // 建立相机
      camera.position.set(600, 600, 600);
      camera.lookAt(0,0,0);//指向mesh对应的位置

      const renderer = new THREE.WebGLRenderer({
        antialias:true, // 锯齿属性
      }); // 建立渲染器
      renderer.setSize(dom?.clientWidth, dom?.clientHeight)
      dom.appendChild(renderer.domElement);
      for (let i = 0; i < 10; i++) {
        const mesh = new THREE.Mesh( geometry[i], material );
        // 沿着x轴分布
        if (i % 2 === 0) {
          mesh.position.set(0,(i*50) + 10,0);
        } else {
          mesh.position.set((i*50) + 10, 0,0);
        }
        scene.add(mesh);
      }
      // AxesHelper：辅助观察的坐标系
      const axesHelper = new THREE.AxesHelper(200);
      scene.add(axesHelper);
      //点光源：两个参数分别表示光源颜色和光照强度
      // 参数1：0xffffff是纯白光,表示光源颜色
      // 参数2：1.0,表示光照强度，可以根据需要调整
      // const pointLight = new THREE.PointLight(0xf5222d, 1);
      // pointLight.intensity = 10000.0;//光照强度
      // pointLight.position.set(400, 400, 400);//点光源放在x轴上
      // pointLight.decay  = 1.0;//设置光源衰减
      // scene.add(pointLight);
      // 光源辅助观察
      // const pointLightHelper = new THREE.PointLightHelper(pointLight, 5, 0xff0000);
      // scene.add(pointLightHelper);
      renderer.render( scene, camera );
    }
  }, []);
  return (
    <div id="threeBody"></div>
  )
}
