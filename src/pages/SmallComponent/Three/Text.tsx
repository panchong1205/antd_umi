import * as THREE from 'three';
import {useEffect} from "react";

import { FontLoader } from 'three/examples/jsm/loaders/FontLoader';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls';

export default () => {
  useEffect(() => {
    THREE.Cache.enabled = true;
    const dom = document.getElementById('threeBody');
    if (dom) {
      const domWidth = dom.clientWidth;
      const domHeight = dom.clientHeight;
      // CAMERA

      const camera = new THREE.PerspectiveCamera( 60, domWidth / domHeight, 0.1, 1000 );
      camera.position.set( 50, 50, 90 );

      // SCENE
      const scene = new THREE.Scene();
      scene.background = new THREE.Color( 0xcccccc );
      // scene.fog = new THREE.Fog( 0x000000, 250, 1400 );

      // RENDERER
      const renderer = new THREE.WebGLRenderer({
        antialias: true
      });
      renderer.setPixelRatio( window.devicePixelRatio );
      renderer.setSize( domWidth, domHeight );
      dom.appendChild( renderer.domElement );

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.05;
      controls.screenSpacePanning = false;
      controls.minDistance = 50;
      controls.maxDistance = 500;
      controls.maxPolarAngle = Math.PI / 2;

      const loader = new FontLoader();
      loader.load( '/threeFonts/helvetiker_regular.typeface.json', ( font ) => {
        const geometry = new TextGeometry( 'Hello three.js!', {
          font: font,
          size: 18,
          depth: 2,
          curveSegments: 32,
          bevelEnabled: false,
          bevelThickness: 0.5,
          bevelSize: 0.5,
          bevelSegments: 8,
        } );
        const textColor = new THREE.Color( '#108ff9' );
        const materials =  new THREE.MeshStandardMaterial( { color: textColor } );
        const text = new THREE.Mesh(geometry, materials);
        text.position.set(-100, 0, 0);
        scene.add(text);
        function animate() {
          requestAnimationFrame( animate );
          controls.update();
          renderer.clear();
          renderer.render( scene, camera );
        }
        animate();
      } );
    }
  }, []);
  return (
    <div id="threeBody"></div>
  )
}
