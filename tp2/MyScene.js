import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTangram } from "./MyTangram.js";
import { MyUnitCube } from "./MyUnitCube.js";
import { MyUnitCubeQuad } from "./MyUnitCubeQuad.js";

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

    //Background color
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    //Initialize scene objects
    this.axis = new CGFaxis(this);
    this.diamond = new MyDiamond(this);
    this.triangle = new MyTriangle(this);
    this.parallelogram = new MyParallelogram(this);
    this.triangleBig = new MyTriangleBig(this);
    this.triangleSmall = new MyTriangleSmall(this);
    this.tangram = new MyTangram(this);
    this.unitCube = new MyUnitCube(this);
    this.unitCubeQuad = new MyUnitCubeQuad(this);

    //Objects connected to MyInterface
    this.displayAxis = true;
    this.displayTriangle = true;
    this.displayDiamond = true;
    this.displayParallelogram = true;
    this.displayTriangleBig = true;
    this.displayTriangleSmall = true;
    this.displayTangram = true;
    this.displayCube = true;
    this.useQuadCube = true;
    this.scaleFactor = 1;
  }
  initLights() {
    this.lights[0].setPosition(15, 2, 5, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
  }
  initCameras() {
    this.camera = new CGFcamera(
      0.4,
      0.1,
      500,
      vec3.fromValues(15, 15, 15),
      vec3.fromValues(0, 0, 0)
    );
  }
  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.2, 0.4, 0.8, 1.0);
    this.setSpecular(0.2, 0.4, 0.8, 1.0);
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

    if (this.displayAxis) this.axis.display();

    this.scale(this.scaleFactor, this.scaleFactor, this.scaleFactor);

    // Start transformations for both cube and tangram
    this.pushMatrix();
  
    // Rotate to make it parallel to XZ plane
    this.rotate(-Math.PI/2, 1, 0, 0);
    
    // Translate to position the upper left corner at the origin
    this.translate(3.5, -3.5, 0);
    
// Display the cubes
if (this.displayCube || this.useQuadCube) {  // Display if either cube is selected
  this.pushMatrix();

  this.setDefaultAppearance(); 
  this.setDiffuse(1, 1, 1, 1.0);
  
  // Scale the cube to match the size of the tangram
  this.scale(7, 7, 0.3);
  
  // Position the cube below the tangram
  this.translate(0, 0, -0.6);
  
  // Choose which cube implementation to display
  if (this.displayCube && !this.useQuadCube) {
  
    this.unitCube.display();
  } 
  else if (!this.displayCube && this.useQuadCube) {
    
    this.unitCubeQuad.display();
  }
  else if (this.displayCube && this.useQuadCube) {
    // Display both cubes
    this.unitCube.display();
    this.unitCubeQuad.display();
  }
  
  this.popMatrix();
}

    // Display the Tangram
    if (this.displayTangram) {
      this.tangram.display();
    }
    
    this.popMatrix();
    
    this.setDefaultAppearance();

    // ---- BEGIN Primitive drawing section

    // this.diamond.display();
    // this.triangle.display();
    // this.parallelogram.display();
    // this.diamond.display();
    //  this.triangleSmall.display();
    // this.triangleBig.display();

    // ---- END Primitive drawing section
  }
}

