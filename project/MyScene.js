import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./objects/MySphere.js";
import { MyPanorama } from "./objects/MyPanorama.js";
import { MyBuilding } from "./objects/MyBuilding.js";
import { MyTree } from "./objects/MyTree.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    // Aumentar velocidades para serem mais perceptíveis
    this.cameraSpeed = 2.0;
    this.cameraRotationSpeed = 0.05;
  }
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    //Background color - Light blue para melhor visibilidade
    this.gl.clearColor(0.529, 0.808, 0.922, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    // Initialize objects
    this.axis = new CGFaxis(this, 20); // Aumentar tamanho dos eixos
    
    // Textura temporária para janelas
    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
      // Criar o edifício
    this.building = new MyBuilding(this, {
      totalWidth: 20,      // Reduzido para melhor proporção
      sideFloors: 3,
      windowsPerFloor: 2,  // Reduzido para 3 janelas por andar
      windowTexture: this.windowTexture
    });

    // Create the tree
    this.tree = new MyTree(this, 3); // Tree with 3 pyramids

    this.setUpdatePeriod(50);
  }
  initLights() {
    // Main light - brighter and closer
    this.lights[0].setPosition(100, 100, 100, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].setAmbient(0.6, 0.6, 0.6, 1.0);
    this.lights[0].enable();
    this.lights[0].update();

    // Add a second light from the opposite side for better illumination
    this.lights[1].setPosition(-100, 100, -100, 1);
    this.lights[1].setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.lights[1].setAmbient(0.4, 0.4, 0.4, 1.0);
    this.lights[1].enable();
    this.lights[1].update();
  }
  initCameras() {
    // Camera setup with wider FOV
    this.camera = new CGFcamera(
      0.8,  // field of view
      0.1,  // near plane
      1000, // far plane
      vec3.fromValues(30, 20, 30),  // position - mais afastada e elevada
      vec3.fromValues(0, 10, 0)     // target - olhando para o meio do edifício
    );
  }
  checkKeys() {
    // Calculate forward and right vectors
    let forward = vec3.create();
    vec3.subtract(forward, this.camera.target, this.camera.position);
    vec3.normalize(forward, forward);

    let right = vec3.create();
    vec3.cross(right, forward, vec3.fromValues(0, 1, 0));
    vec3.normalize(right, right);

    // Store original position and target
    let newPosition = vec3.clone(this.camera.position);
    let newTarget = vec3.clone(this.camera.target);
    let moved = false;

    // Forward/Backward movement
    if (this.gui.isKeyPressed("KeyW")) {
      vec3.scaleAndAdd(newPosition, newPosition, forward, this.cameraSpeed);
      vec3.scaleAndAdd(newTarget, newTarget, forward, this.cameraSpeed);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyS")) {
      vec3.scaleAndAdd(newPosition, newPosition, forward, -this.cameraSpeed);
      vec3.scaleAndAdd(newTarget, newTarget, forward, -this.cameraSpeed);
      moved = true;
    }

    // Left/Right movement
    if (this.gui.isKeyPressed("KeyA")) {
      vec3.scaleAndAdd(newPosition, newPosition, right, -this.cameraSpeed);
      vec3.scaleAndAdd(newTarget, newTarget, right, -this.cameraSpeed);
      moved = true;
    }
    if (this.gui.isKeyPressed("KeyD")) {
      vec3.scaleAndAdd(newPosition, newPosition, right, this.cameraSpeed);
      vec3.scaleAndAdd(newTarget, newTarget, right, this.cameraSpeed);
      moved = true;
    }

    // Apply movement if any key was pressed
    if (moved) {
      vec3.copy(this.camera.position, newPosition);
      vec3.copy(this.camera.target, newTarget);
    }

    // Rotation
    if (this.gui.isKeyPressed("ArrowLeft")) {
      this.camera.orbit(vec3.fromValues(0, 1, 0), this.cameraRotationSpeed);
    }
    if (this.gui.isKeyPressed("ArrowRight")) {
      this.camera.orbit(vec3.fromValues(0, 1, 0), -this.cameraRotationSpeed);
    }
    if (this.gui.isKeyPressed("ArrowUp")) {
      let rotationAxis = vec3.create();
      vec3.cross(rotationAxis, vec3.fromValues(0, 1, 0), forward);
      vec3.normalize(rotationAxis, rotationAxis);
      this.camera.orbit(rotationAxis, -this.cameraRotationSpeed);
    }
    if (this.gui.isKeyPressed("ArrowDown")) {
      let rotationAxis = vec3.create();
      vec3.cross(rotationAxis, vec3.fromValues(0, 1, 0), forward);
      vec3.normalize(rotationAxis, rotationAxis);
      this.camera.orbit(rotationAxis, this.cameraRotationSpeed);
    }
  }

  update(t) {
    this.checkKeys();
  }

  setDefaultAppearance() {
    this.setAmbient(0.5, 0.5, 0.5, 1.0);
    this.setDiffuse(0.5, 0.5, 0.5, 1.0);
    this.setSpecular(0.5, 0.5, 0.5, 1.0);
    this.setShininess(10.0);
  }
  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);

    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();
    this.pushMatrix();

    this.axis.display();    // Levantar tudo para ver melhor
    this.pushMatrix();
    this.translate(0, 0.1, 0); // levantar um pouco
    this.building.display();
    this.popMatrix();

    // Display the tree next to the building
    this.pushMatrix();
    this.translate(15, 0, 0); // Position the tree to the right of the building
    this.tree.display();
    this.popMatrix();

    this.popMatrix();
  }
}