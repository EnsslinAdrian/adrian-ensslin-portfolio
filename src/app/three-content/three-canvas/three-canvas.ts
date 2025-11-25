import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';

import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { createNoise3D } from 'simplex-noise';
import { OrbitControls } from 'three/examples/jsm/Addons.js';

import { particleVertex } from '../../shader/vertex';
import { particleFragment } from '../../shader/fragment';

@Component({
  selector: 'app-three-canvas',
  templateUrl: './three-canvas.html',
  styleUrls: ['./three-canvas.scss'],
})
export class ThreeCanvas implements AfterViewInit {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  // Three.js variables
  public scene = new THREE.Scene();
  public renderer!: THREE.WebGLRenderer;

  // Camera setup
  public camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  public controls!: OrbitControls;

  // Size and resize handling
  private resizeHandler = this.onWindowResize.bind(this);
  public size = { width: window.innerWidth, height: window.innerHeight };

  // Post-processing
  private composer!: EffectComposer;

  // Raycaster for interactivity (if needed in future)
  private mouse = new THREE.Vector2();
  private raycaster = new THREE.Raycaster();
  private mouseActivated = false;

  constructor() {
    this.animate = this.animate.bind(this);
  }

  ngAfterViewInit() {
    this.set_canvas();
    this.set_orbit_controls();
    this.set_geometry();
    this.set_ambient_light();

    this.camera.position.z = 5;

    this.set_postprocessing();

    window.addEventListener("mousemove", this.onMouseMove.bind(this));
    window.addEventListener('resize', this.resizeHandler);
    this.renderer.setAnimationLoop(this.animate);
  }

  // Animation loop
  animate() {
    this.sphere.rotation.y += 0.002;
    this.sphere.rotation.x += 0.002;
    const t = performance.now() * 0.002;
    this.deformSphere(t);


    this.controls.update();
    this.composer.render();
  }

  // Canvas setup
  set_canvas() {
    const canvas = this.canvasRef.nativeElement;

    this.size.width = canvas.clientWidth;
    this.size.height = canvas.clientHeight;

    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true
    });

    this.renderer.setSize(this.size.width, this.size.height, false);
  }

  // Orbit controls setup
  set_orbit_controls() {
    this.controls = new OrbitControls(this.camera, this.canvasRef.nativeElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.1;
    this.controls.enableZoom = false;

    // Auf Handy → vertikales bewegen deaktivieren
    if (window.innerWidth < 768) {
      this.controls.enablePan = false;
      this.controls.minPolarAngle = Math.PI / 2;
      this.controls.maxPolarAngle = Math.PI / 2;
    }
  }

  // Geometry setup
  private sphere!: THREE.Points;
  private sphereOriginalPositions!: Float32Array;
  private velocities!: Float32Array;

  set_geometry() {
    const radius = 2;
    const count = 8000; // Anzahl der Punkte (mehr = dichter)

    const positions = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      // Zufällige Punktverteilung auf der Kugel
      const u = Math.random();
      const v = Math.random();

      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);

      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.sin(phi) * Math.sin(theta);
      const z = Math.cos(phi);

      // leichter radialer jitter (Chaos)
      const jitter = (Math.random() - 0.5) * 0.08; // 0.08 = weiches Chaos
      const finalRadius = radius + jitter;

      positions[i * 3 + 0] = x * finalRadius;
      positions[i * 3 + 1] = y * finalRadius;
      positions[i * 3 + 2] = z * finalRadius;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const material = new THREE.ShaderMaterial({
      vertexShader: particleVertex,
      fragmentShader: particleFragment,
      uniforms: {
        uTime: { value: 0 },
        uSize: { value: 40 },
        uColor: { value: new THREE.Color(0x03adfc) }
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: false // kannst du auch kombinieren, falls gewünscht
    });


    const scales = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      scales[i] = 0.001 + Math.random() * 0.005;  // oder 1.0 falls alles gleich groß
    }

    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));


    // Originalpositionen kopieren für deformSphere
    this.sphereOriginalPositions = new Float32Array(positions);
    this.velocities = new Float32Array(positions.length);

    this.sphere = new THREE.Points(geometry, material);
    this.scene.add(this.sphere);
  }

  // Ambient light setup
  set_ambient_light() {
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.1);
    this.scene.add(ambientLight);
  }

  // Post-processing setup
  set_postprocessing() {
    // Composer erstellen
    this.composer = new EffectComposer(this.renderer);

    // Scene rendern
    const renderPass = new RenderPass(this.scene, this.camera);
    this.composer.addPass(renderPass);

    // Bloom-Effekt hinzufügen
    const isMobile = window.innerWidth < 768;

    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(this.size.width, this.size.height),
      isMobile ? 1.4 : 4.0,   // Stärke halbieren auf Mobile
      isMobile ? 0.6 : 1.0,   // Radius kleiner auf Mobile
      0.0                     // threshold
    );

    this.composer.addPass(bloomPass);
  }

  // Handle window resize
  onWindowResize() {
    const canvas = this.canvasRef.nativeElement;

    this.size.width = canvas.clientWidth;
    this.size.height = canvas.clientHeight;

    this.camera.aspect = this.size.width / this.size.height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(this.size.width, this.size.height, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    this.composer.setSize(this.size.width, this.size.height); // <-- wichtig
  }

  // Handle mouse move
  onMouseMove(event: MouseEvent) {
    this.mouseActivated = true;

    const rect = this.canvasRef.nativeElement.getBoundingClientRect();

    this.mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    this.mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
  }

  // Cleanup
  ngOnDestroy() {
    window.removeEventListener("mousemove", this.onMouseMove.bind(this));
    window.removeEventListener('resize', this.resizeHandler);
  }

  // Sphere deformation
  deformSphere(time: number) {
    const geometry = this.sphere.geometry as THREE.BufferGeometry;
    const positions = geometry.attributes["position"].array as Float32Array;

    // Raycast gegen die Sphere
    let intersects: THREE.Intersection[] = [];
    let attractPoint: THREE.Vector3 | null = null;

    if (this.mouseActivated) {
      intersects = this.raycaster.intersectObject(this.sphere);
      if (intersects.length > 0) {
        attractPoint = intersects[0].point.clone();
      }
    }

    // Parameter fein abgestimmt
    const magnetStrength = 0.02;   // Anziehungskraft
    const returnStrength = 0.03;   // Rückstellkraft
    const damping = 0.88;          // Motion-Glättung (weniger = weicher)
    const wobbleStrength = 0.5;   // Stärke der Wellen (Regler!)
    const wobbleSpeed = 0.8;       // Geschwindigkeit der Wellen

    for (let i = 0; i < positions.length; i += 3) {

      // Originalposition
      const ox = this.sphereOriginalPositions[i];
      const oy = this.sphereOriginalPositions[i + 1];
      const oz = this.sphereOriginalPositions[i + 2];

      // Aktuelle Position
      let x = positions[i];
      let y = positions[i + 1];
      let z = positions[i + 2];

      // Velocity
      let vx = this.velocities[i];
      let vy = this.velocities[i + 1];
      let vz = this.velocities[i + 2];

      // ---------------------------------------------------
      // 🌊 ORGANISCHES WABERN (Flüssigkeitsbewegung)
      // ---------------------------------------------------
      const wobble =
        Math.sin(ox * 0.7 + time * wobbleSpeed) * 0.25 +
        Math.sin(oy * 1.1 + time * (wobbleSpeed * 0.8)) * 0.25 +
        Math.sin(oz * 0.9 + time * (wobbleSpeed * 1.3)) * 0.25;

      const wobbleFactor = 1 + wobble * wobbleStrength;

      // Zielpunkt = original Punkt + organisches Wabern
      const tx = ox * wobbleFactor;
      const ty = oy * wobbleFactor;
      const tz = oz * wobbleFactor;

      // ---------------------------------------------------
      // 🧲 MAGNET-ANZIEHUNG ZUR MAUS
      // ---------------------------------------------------
      if (this.mouseActivated && attractPoint) {
        const dx = attractPoint.x - x;
        const dy = attractPoint.y - y;
        const dz = attractPoint.z - z;

        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        const force = Math.min(1 / dist, 1) * magnetStrength;

        vx += dx * force;
        vy += dy * force;
        vz += dz * force;
      }

      // ---------------------------------------------------
      // ↩ RÜCKSTELLUNG ZUM wobble-Zielpunkt
      // ---------------------------------------------------
      vx += (tx - x) * returnStrength;
      vy += (ty - y) * returnStrength;
      vz += (tz - z) * returnStrength;

      // ---------------------------------------------------
      // 🫧 DÄMPFUNG (macht Bewegung weich)
      // ---------------------------------------------------
      vx *= damping;
      vy *= damping;
      vz *= damping;

      // Geschwindigkeit abspeichern
      this.velocities[i] = vx;
      this.velocities[i + 1] = vy;
      this.velocities[i + 2] = vz;

      // Neue Position setzen
      positions[i] = x + vx;
      positions[i + 1] = y + vy;
      positions[i + 2] = z + vz;
    }

    geometry.attributes["position"].needsUpdate = true;
  }

}


