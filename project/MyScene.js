import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./objects/MySphere.js";

/**
 * MyScene
 * @constructor
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
  }
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    //Background color - back to black
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    this.setUpdatePeriod(50);

    //Initialize scene objects
    this.axis = new CGFaxis(this, 20, 1);
    this.plane = new MyPlane(this, 64);
    this.sphere = new MySphere(this, 32, 16); 
    
    // Initialize texture and material for the sphere
    this.earthTexture = new CGFtexture(this, "textures/earth.jpg");
    this.sphereMaterial = new CGFappearance(this);
    this.sphereMaterial.setTexture(this.earthTexture);
    this.sphereMaterial.setTextureWrap('REPEAT', 'REPEAT');
    this.sphereMaterial.setAmbient(0.6, 0.6, 0.6, 1.0); 
    this.sphereMaterial.setDiffuse(1.0, 1.0, 1.0, 1.0); 
    this.sphereMaterial.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.sphereMaterial.setShininess(10);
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
    this.camera = new CGFcamera(
      0.4,
      0.1,
      1000,
      vec3.fromValues(200, 200, 200),
      vec3.fromValues(0, 0, 0)
    );
  }
  checkKeys() {
    var text = "Keys pressed: ";
    var keysPressed = false;

    // Check for key codes e.g. in https://keycode.info/
    if (this.gui.isKeyPressed("KeyW")) {
      text += " W ";
      keysPressed = true;
    }

    if (this.gui.isKeyPressed("KeyS")) {
      text += " S ";
      keysPressed = true;
    }
    if (keysPressed)
      console.log(text);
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
    // ---- BEGIN Background, camera and axis setup
    // Clear image and depth buffer everytime we update the scene
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    // Initialize Model-View matrix as identity (no transformation
    this.updateProjectionMatrix();
    this.loadIdentity();
    // Apply transformations corresponding to the camera position relative to the origin
    this.applyViewMatrix();

    // Draw axis with default material to show proper colors
    this.setDefaultAppearance();
    this.axis.display();

    // Display only the sphere centered at origin with earth texture
    this.pushMatrix();
    // No translation - sphere is centered at (0,0,0)
    this.scale(30, 30, 30); 
    this.sphereMaterial.apply(); 
    this.sphere.display();
    this.popMatrix();
  }
}