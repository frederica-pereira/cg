import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";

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

    //Objects connected to MyInterface
    this.displayAxis = true;
    this.displayTriangle = true;
    this.displayDiamond = true;
    this.displayParallelogram = true;
    this.displayTriangleBig = true;
    this.displayTriangleSmall = true;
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

    if (this.displayDiamond) {
      this.pushMatrix();
      this.rotate(Math.PI/4, 0, 0, 1);  
      this.translate(1, -2, 0);  
      this.diamond.display();
      this.popMatrix();
    }

    if (this.displayTriangleSmall) {
      this.pushMatrix();
      this.rotate(3*Math.PI/4, 0, 0, 1);
      this.translate(-1, 0, 0);
      this.triangleSmall.display();
      this.popMatrix();
    }

    if (this.displayTriangleSmall) {
      this.pushMatrix();
      this.translate(-2.1, -0.7, 0);
      this.rotate(-3*Math.PI/4, 0, 0, 1);
      this.triangleSmall.display();
      this.popMatrix();
    }

    if (this.displayTriangle) {
      this.pushMatrix();
      this.translate(1.415, 0, 0);
      this.rotate(-Math.PI/4, 0, 0, 1);
      this.triangle.display();
      this.popMatrix();
    }

    if (this.displayParallelogram){
      this.pushMatrix();  
      this.translate(-1.4, 0, 0);
      this.rotate(Math.PI/4, 0, 0, 1);
      this.scale(1, -1, 1);  
      this.parallelogram.display();
      this.popMatrix();
    }

    if (this.displayTriangleBig) {
      this.pushMatrix();  
      this.translate(-1.4, 0, 0);
      this.rotate(Math.PI/4, 0, 0, 1);
      this.triangleBig.display();
      this.popMatrix();
    }

    if (this.displayTriangleBig) {
      this.pushMatrix();  
      this.rotate(Math.PI, 0, 0, 1);
      this.scale(1, -1, 1);  
      this.translate(0.7, 1.42, 0)
      this.triangleBig.display();
      this.popMatrix();
    }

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

