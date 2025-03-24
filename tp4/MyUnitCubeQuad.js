import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyUnitCubeQuad
 * @constructor
 */
export class MyUnitCubeQuad extends CGFobject {
  constructor(scene, top, front, right, back, left, bottom) {
    super(scene);

    this.initMaterials(top, front, right, back, left, bottom);
    
    //Initialize scene objects
    this.quad = new MyQuad(this.scene);

    this.scaleFactor = 1;
  }
  
  initMaterials(top, front, right, back, left, bottom){
    
    this.materialTop = new CGFappearance(this.scene);
    this.materialTop.setAmbient(1, 1, 1, 1.0);
    this.materialTop.setDiffuse(1, 1, 1, 1.0);
    this.materialTop.setSpecular(1, 1, 1, 1.0);
    this.materialTop.setShininess(10.0);
    this.materialTop.loadTexture('images/'+ top);

    this.materialFront = new CGFappearance(this.scene);
    this.materialFront.setAmbient(1, 1, 1, 1.0);
    this.materialFront.setDiffuse(1, 1, 1, 1.0);
    this.materialFront.setSpecular(1, 1, 1, 1.0);
    this.materialFront.setShininess(10.0);
    this.materialFront.loadTexture('images/'+front);

    this.materialRight = new CGFappearance(this.scene);
    this.materialRight.setAmbient(1, 1, 1, 1.0);
    this.materialRight.setDiffuse(1, 1, 1, 1.0);
    this.materialRight.setSpecular(1, 1, 1, 1.0);
    this.materialRight.setShininess(10.0);
    this.materialRight.loadTexture('images/'+right);

    this.materialLeft = new CGFappearance(this.scene);
    this.materialLeft.setAmbient(1, 1, 1, 1.0);
    this.materialLeft.setDiffuse(1, 1, 1, 1.0);
    this.materialLeft.setSpecular(1, 1, 1, 1.0);
    this.materialLeft.setShininess(10.0);
    this.materialLeft.loadTexture('images/'+back);

    this.materialBack = new CGFappearance(this.scene);
    this.materialBack.setAmbient(1, 1, 1, 1.0);
    this.materialBack.setDiffuse(1, 1, 1, 1.0);
    this.materialBack.setSpecular(1, 1, 1, 1.0);
    this.materialBack.setShininess(10.0);
    this.materialBack.loadTexture('images/'+left);

    this.materialBottom = new CGFappearance(this.scene);
    this.materialBottom.setAmbient(1, 1, 1, 1.0);
    this.materialBottom.setDiffuse(1, 1, 1, 1.0);
    this.materialBottom.setSpecular(1, 1, 1, 1.0);
    this.materialBottom.setShininess(10.0);
    this.materialBottom.loadTexture('images/'+bottom);
  }

  display() {
    // ---- FRONT face
    this.scene.pushMatrix();
    this.materialFront.apply();
    this.scene.translate(0, 0, 0.5);
    this.quad.display();
    this.scene.popMatrix();

    // ---- BACK face
    this.scene.pushMatrix();
    this.materialBack.apply();
    this.scene.translate(0, 0, -0.5);
    this.scene.rotate(Math.PI, 0, 1, 0);
    this.quad.display();
    this.scene.popMatrix();

    // ---- TOP face
    this.scene.pushMatrix();
    this.materialTop.apply();
    this.scene.translate(0, 0.5, 0);
    this.scene.rotate(-Math.PI/2, 1, 0, 0);
    this.quad.display();
    this.scene.popMatrix();

    // ---- BOTTOM face
    this.scene.pushMatrix();
    this.materialBottom.apply();
    this.scene.translate(0, -0.5, 0);
    this.scene.rotate(Math.PI/2, 1, 0, 0);
    this.quad.display();
    this.scene.popMatrix();

    // ---- LEFT face
    this.scene.pushMatrix();
    this.materialLeft.apply();
    this.scene.translate(0.5, 0, 0);
    this.scene.rotate(Math.PI/2, 0, 1, 0);
    this.quad.display();
    this.scene.popMatrix();

    // ---- RIGHT face
    this.scene.pushMatrix();
    this.materialRight.apply();
    this.scene.translate(-0.5, 0, 0);
    this.scene.rotate(-Math.PI/2, 0, 1, 0);
    this.quad.display();
    this.scene.popMatrix();
  }
}