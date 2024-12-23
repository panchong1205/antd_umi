import { useEffect } from 'react';
import * as THREE from 'three';

export default () => {
  useEffect(() => {
    const dom = document.getElementById('threeBody');
    if (dom) {
      const scene = new THREE.Scene(); // 建立场景
      scene.background = new THREE.Color( 0xffffff );
      const camera = new THREE.PerspectiveCamera(75, dom?.clientWidth / dom?.clientHeight, 1, 2000); // 建立相机
      const renderer = new THREE.WebGLRenderer(); // 建立渲染器
      renderer.setSize(dom?.clientWidth, dom?.clientHeight)
      dom.appendChild(renderer.domElement);
      camera.position.z = 3;

      // 创建几何形状
      const geometry = new THREE.BoxGeometry(1, 1, 1);
      // 创建材质
      const material = new THREE.MeshBasicMaterial({ color: "hotpink" });
      // 组合mesh
      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      const clock = new THREE.Clock();
      const tick = () => {
        // 更新物体：clock.getElapsedTime()获取clock运行到现在的秒数
        mesh.rotation.z = Math.PI * clock.getElapsedTime();
        // 渲染
        renderer.render(scene, camera);
        window.requestAnimationFrame(tick);
      };
      tick();
    }
  }, []);
  return (
    <div id="threeBody"></div>
  )
}
