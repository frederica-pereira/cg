import { CGFobject } from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

/**
 * MyUnitCubeQuad
 * @constructor
 * @param scene 
 */
export class MyUnitCubeQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.quad = new MyQuad(this.scene);
    }

    display() {
        // Front face (z = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.5);
        this.quad.display();
        this.scene.popMatrix();

        // Back face (z = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0); // Rotate 180 degrees around Y
        this.quad.display();
        this.scene.popMatrix();

        // Right face (x = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI/2, 0, 1, 0); // Rotate 90 degrees around Y
        this.quad.display();
        this.scene.popMatrix();

        // Left face (x = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI/2, 0, 1, 0); // Rotate -90 degrees around Y
        this.quad.display();
        this.scene.popMatrix();

        // Top face (y = 0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI/2, 1, 0, 0); // Rotate -90 degrees around X
        this.quad.display();
        this.scene.popMatrix();

        // Bottom face (y = -0.5)
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0); // Rotate 90 degrees around X
        this.quad.display();
        this.scene.popMatrix();
    }
}