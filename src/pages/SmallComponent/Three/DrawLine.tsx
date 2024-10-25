import * as THREE from 'three';
import {useEffect} from "react";

export default () => {
  useEffect(() => {
    const dom = document.getElementById('threeBody');
    if (dom) {
      const domWidth = dom.clientWidth;
      const domHeight = dom.clientHeight;
      const renderer = new THREE.WebGLRenderer();
      renderer.setSize(domWidth, domHeight );
      dom.appendChild( renderer.domElement );

      const camera = new THREE.PerspectiveCamera( 45, domWidth / domHeight, 1, 500 );
      camera.position.set( 0, 0, 100 );
      camera.lookAt( 0, 0, 0 );

      const scene = new THREE.Scene();

      const material = new THREE.LineBasicMaterial( { color: 0xFF5F64 } );

      const points = [];
      points.push( new THREE.Vector3( - 10, 0, 0 ) );
      points.push( new THREE.Vector3( 0, 10, 0 ) );
      points.push( new THREE.Vector3( 10, 0, 0 ) );

      const geometry = new THREE.BufferGeometry().setFromPoints( points );

      const line = new THREE.Line( geometry, material );
      scene.add( line );
      renderer.render( scene, camera );
    }
  }, []);
  return <div id="threeBody"></div>
}
