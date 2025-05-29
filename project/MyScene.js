import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MySphere } from "./objects/MySphere.js";
import { MyPanorama } from "./objects/MyPanorama.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    
    // Propriedades necessárias para a interface (mesmo que não usadas)
    this.cameraSpeed = 1.0;
    this.cameraRotationSpeed = 0.1;
    
    // Propriedades para teclas F12, etc.
    this.F12 = false;
  }
  
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    // Background color - escuro já que temos panorama
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    // Initialize objects
    this.axis = new CGFaxis(this, 10);
    
    // Textura panorâmica
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    
    // Criar panorama
    this.panorama = new MyPanorama(this, this.panoramaTexture);

    this.setUpdatePeriod(50);
  }
  
  initLights() {
    // Uma luz simples
    this.lights[0].setPosition(15, 0, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].setAmbient(0.2, 0.4, 0.8, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  
  initCameras() {
    // Camera com FOV ajustado para panorama (conforme guião)
    this.camera = new CGFcamera(
      1.0,  // field of view para melhor experiência panorâmica
      0.1,  // near plane
      1000, // far plane
      vec3.fromValues(2, 2, 5),   // position inicial
      vec3.fromValues(0, 2, 0)    // target
    );
  }

  // Método para controles de câmera
  checkKeys() {
    if (!this.gui) return;

    // Calculate forward and right vectors
    let forward = vec3.create();
    vec3.subtract(forward, this.camera.target, this.camera.position);
    vec3.normalize(forward, forward);

    let right = vec3.create();
    vec3.cross(right, forward, vec3.fromValues(0, 1, 0));
    vec3.normalize(right, right);

    let up = vec3.fromValues(0, 1, 0);

    // Movement vectors
    let movement = vec3.create();
    let moved = false;

    // Forward/Backward movement
    if (this.gui.isKeyPressed("KeyW")) {
      let forwardMovement = vec3.create();
      vec3.scale(forwardMovement, forward, this.cameraSpeed);
      vec3.add(movement, movement, forwardMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyS")) {
      let backwardMovement = vec3.create();
      vec3.scale(backwardMovement, forward, -this.cameraSpeed);
      vec3.add(movement, movement, backwardMovement);
      moved = true;
    }

    // Left/Right movement
    if (this.gui.isKeyPressed("KeyA")) {
      let leftMovement = vec3.create();
      vec3.scale(leftMovement, right, -this.cameraSpeed);
      vec3.add(movement, movement, leftMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyD")) {
      let rightMovement = vec3.create();
      vec3.scale(rightMovement, right, this.cameraSpeed);
      vec3.add(movement, movement, rightMovement);
      moved = true;
    }

    // Up/Down movement
    if (this.gui.isKeyPressed("KeyQ")) {
      let upMovement = vec3.create();
      vec3.scale(upMovement, up, this.cameraSpeed);
      vec3.add(movement, movement, upMovement);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyE")) {
      let downMovement = vec3.create();
      vec3.scale(downMovement, up, -this.cameraSpeed);
      vec3.add(movement, movement, downMovement);
      moved = true;
    }

    // Apply movement if any key was pressed
    if (moved) {
      vec3.add(this.camera.position, this.camera.position, movement);
      vec3.add(this.camera.target, this.camera.target, movement);
    }

    // ROTAÇÃO MANUAL (sem usar orbit)
    let rotationSpeed = 0.05;
    
    // Horizontal rotation (Left/Right arrows)
    if (this.gui.isKeyPressed("ArrowLeft")) {
      // Calcular novo target rodando à esquerda
      let newTarget = vec3.create();
      vec3.subtract(newTarget, this.camera.target, this.camera.position);
      
      // Rotação no eixo Y
      let cosAngle = Math.cos(-rotationSpeed);
      let sinAngle = Math.sin(-rotationSpeed);
      let x = newTarget[0] * cosAngle - newTarget[2] * sinAngle;
      let z = newTarget[0] * sinAngle + newTarget[2] * cosAngle;
      
      newTarget[0] = x;
      newTarget[2] = z;
      
      vec3.add(this.camera.target, this.camera.position, newTarget);
    }
    
    if (this.gui.isKeyPressed("ArrowRight")) {
      // Calcular novo target rodando à direita
      let newTarget = vec3.create();
      vec3.subtract(newTarget, this.camera.target, this.camera.position);
      
      // Rotação no eixo Y (sentido contrário)
      let cosAngle = Math.cos(rotationSpeed);
      let sinAngle = Math.sin(rotationSpeed);
      let x = newTarget[0] * cosAngle - newTarget[2] * sinAngle;
      let z = newTarget[0] * sinAngle + newTarget[2] * cosAngle;
      
      newTarget[0] = x;
      newTarget[2] = z;
      
      vec3.add(this.camera.target, this.camera.position, newTarget);
    }
    
    // Vertical rotation (Up/Down arrows)
    if (this.gui.isKeyPressed("ArrowUp")) {
      // Mover target para cima (limitado)
      let direction = vec3.create();
      vec3.subtract(direction, this.camera.target, this.camera.position);
      direction[1] += rotationSpeed * 2; // Olhar mais para cima
      vec3.add(this.camera.target, this.camera.position, direction);
    }
    
    if (this.gui.isKeyPressed("ArrowDown")) {
      // Mover target para baixo (limitado)
      let direction = vec3.create();
      vec3.subtract(direction, this.camera.target, this.camera.position);
      direction[1] -= rotationSpeed * 2; // Olhar mais para baixo
      vec3.add(this.camera.target, this.camera.position, direction);
    }

  }

  update(t) {
    this.checkKeys();
  }

  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.6, 0.6, 0.6, 1.0);
    this.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.setShininess(10.0);
  }
  
  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);

    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    // Desabilitar culling temporariamente para panorama
    this.gl.disable(this.gl.CULL_FACE);

    // Desenhar panorama primeiro (fundo)
    this.panorama.display();

    // Reabilitar culling
    this.gl.enable(this.gl.CULL_FACE);

    // Eixos para referência
    this.axis.display();
  }
}