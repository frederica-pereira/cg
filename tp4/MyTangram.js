import { CGFobject, CGFappearance } from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleBig } from "./MyTriangleBig.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";

/**
 * MyTangram
 * @constructor
 * @param scene
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);
        
        // Create tangram-specific material with tangram.png
        this.tangramMaterial = new CGFappearance(scene);
        this.tangramMaterial.setAmbient(0.1, 0.1, 0.1, 1);
        this.tangramMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.tangramMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.tangramMaterial.setShininess(10.0);
        this.tangramMaterial.loadTexture('images/tangram.png');
        this.tangramMaterial.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
        
        // Initialize shapes
        this.diamond = new MyDiamond(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.triangleBig = new MyTriangleBig(this.scene);
        this.triangleSmall = new MyTriangleSmall(this.scene);
    }

    display() {
        // Apply tangram-specific material (not the scene material)
        this.tangramMaterial.apply();

        // Diamond (Green) - EXACT COPY of your original TP2 tangram positioning
        this.scene.pushMatrix();
        this.scene.setDiffuse(0, 1, 0, 1);
        this.scene.rotate(Math.PI/4, 0, 0, 1);  
        this.scene.translate(1, -2, 0);  
        this.diamond.display();
        this.scene.popMatrix();

        // First small triangle (Purple)
        this.scene.pushMatrix();
        this.scene.setDiffuse(0.8, 0, 1, 1);
        this.scene.rotate(3*Math.PI/4, 0, 0, 1);
        this.scene.translate(-1, 0, 0);
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Second small triangle (Red)
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0, 0, 1);
        this.scene.translate(-2.1, -0.7, 0);
        this.scene.rotate(-3*Math.PI/4, 0, 0, 1);
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Regular triangle (Pink)
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0.41, 0.7, 1);
        this.scene.translate(1.415, 0, 0);
        this.scene.rotate(-Math.PI/4, 0, 0, 1);
        this.triangle.display();
        this.scene.popMatrix();

        // Parallelogram (Yellow)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(1, 1, 0, 1);
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.parallelogram.display();
        this.scene.popMatrix();

        // First big triangle (Orange)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(1, 0.6, 0, 1);
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.triangleBig.display();
        this.scene.popMatrix();

        // Second big triangle (Blue)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(0, 0.5, 1, 1);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.scene.translate(0.7, 1.42, 0);
        this.triangleBig.display();
        this.scene.popMatrix();
    }
}