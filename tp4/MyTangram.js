import { CGFobject, CGFappearance, CGFtexture } from '../lib/CGF.js';
import { MyDiamond } from "./MyDiamond.js";
import { MyParallelogram } from "./MyParallelogram.js";
import { MyTriangle } from "./MyTriangle.js";
import { MyTriangleSmall } from "./MyTriangleSmall.js";
import { MyTriangleBig } from "./MyTriangleBig.js";

/**
 * MyTangram
 * @constructor
 * @param scene
 */
export class MyTangram extends CGFobject {
    constructor(scene) {
        super(scene);

        // Create the texture for all tangram pieces
        this.tangramTex = new CGFtexture(this.scene, 'images/tangram.png');
        
        // Create the material for the tangram
        this.tangramMaterial = new CGFappearance(this.scene);
        this.tangramMaterial.setAmbient(0.7, 0.7, 0.7, 1);
        this.tangramMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.tangramMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.tangramMaterial.setShininess(10.0);
        this.tangramMaterial.setTexture(this.tangramTex);
        
        // Texture coordinates for each piece
        // Small triangles
        let redCoords = [0.25, 0.75, 0.75, 0.75, 0.5, 0.5, 0.25, 0.75, 0.75, 0.75, 0.5, 0.5];
        let purpleCoords = [0, 0, 0, 0.5, 0.25, 0.25, 0, 0, 0, 0.5, 0.25, 0.25];
        
        // Big triangles
        let orangeCoords = [1, 1, 1, 0, 0.5, 0.5, 1, 1, 1, 0, 0.5, 0.5];
        let blueCoords = [1, 0, 0, 0, 0.5, 0.5, 1, 0, 0, 0, 0.5, 0.5];
        
        // Initialize shapes with specific texture coordinates
        this.diamond = new MyDiamond(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.triangleSmall1 = new MyTriangleSmall(this.scene, redCoords);
        this.triangleSmall2 = new MyTriangleSmall(this.scene, purpleCoords);
        this.triangleBig1 = new MyTriangleBig(this.scene, orangeCoords);
        this.triangleBig2 = new MyTriangleBig(this.scene, blueCoords);
    }

    display() {
        // Apply the tangram texture to all pieces
        this.tangramMaterial.apply();

        // Diamond (green)
        this.scene.pushMatrix();
        this.scene.setDiffuse(0, 1, 0, 1);
        this.scene.rotate(Math.PI/4, 0, 0, 1);  
        this.scene.translate(1, -2, 0);  
        this.diamond.display();
        this.scene.popMatrix();

        // First small triangle (purple)
        this.scene.pushMatrix();
        this.scene.setDiffuse(0.8, 0, 1, 1);
        this.scene.rotate(3*Math.PI/4, 0, 0, 1);
        this.scene.translate(-1, 0, 0);
        this.triangleSmall1.display();
        this.scene.popMatrix();

        // Second small triangle (red)
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0, 0, 1);
        this.scene.translate(-2.1, -0.7, 0);
        this.scene.rotate(-3*Math.PI/4, 0, 0, 1);
        this.triangleSmall2.display();
        this.scene.popMatrix();

        // Regular triangle (pink)
        this.scene.pushMatrix();
        this.scene.setDiffuse(1, 0.41, 0.7, 1);
        this.scene.translate(1.415, 0, 0);
        this.scene.rotate(-Math.PI/4, 0, 0, 1);
        this.triangle.display();
        this.scene.popMatrix();

        // Parallelogram (yellow)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(1, 1, 0, 1);
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.parallelogram.display();
        this.scene.popMatrix();

        // First big triangle (orange)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(1, 0.6, 0, 1);
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.triangleBig1.display();
        this.scene.popMatrix();

        // Second big triangle (blue)
        this.scene.pushMatrix();  
        this.scene.setDiffuse(0, 0.5, 1, 1);
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.scene.translate(0.7, 1.42, 0);
        this.triangleBig2.display();
        this.scene.popMatrix();
    }
}