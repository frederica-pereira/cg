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
        
        // Initialize shapes
        this.diamond = new MyDiamond(this.scene);
        this.triangle = new MyTriangle(this.scene);
        this.parallelogram = new MyParallelogram(this.scene);
        this.triangleBig = new MyTriangleBig(this.scene);
        this.triangleSmall = new MyTriangleSmall(this.scene);

        // Initialize materials
        this.initMaterials();
    }

    initMaterials() {
        // Green material for Diamond
        this.materialGreen = new CGFappearance(this.scene);
        this.materialGreen.setAmbient(0, 1, 0, 1.0);
        this.materialGreen.setDiffuse(0, 1, 0, 1.0);
        this.materialGreen.setSpecular(1, 1, 1, 1.0);
        this.materialGreen.setShininess(100.0);

        // Purple material for First Small Triangle
        this.materialPurple = new CGFappearance(this.scene);
        this.materialPurple.setAmbient(0.8, 0, 1, 1.0);
        this.materialPurple.setDiffuse(0.8, 0, 1, 1.0);
        this.materialPurple.setSpecular(1, 1, 1, 1.0);
        this.materialPurple.setShininess(100.0);

        // Red material for Second Small Triangle
        this.materialRed = new CGFappearance(this.scene);
        this.materialRed.setAmbient(1, 0, 0, 1.0);
        this.materialRed.setDiffuse(1, 0, 0, 1.0);
        this.materialRed.setSpecular(1, 1, 1, 1.0);
        this.materialRed.setShininess(100.0);

        // Pink material for Regular Triangle
        this.materialPink = new CGFappearance(this.scene);
        this.materialPink.setAmbient(1, 0.41, 0.7, 1.0);
        this.materialPink.setDiffuse(1, 0.41, 0.7, 1.0);
        this.materialPink.setSpecular(1, 1, 1, 1.0);
        this.materialPink.setShininess(100.0);

        // Yellow material for Parallelogram
        this.materialYellow = new CGFappearance(this.scene);
        this.materialYellow.setAmbient(1, 1, 0, 1.0);
        this.materialYellow.setDiffuse(1, 1, 0, 1.0);
        this.materialYellow.setSpecular(1, 1, 1, 1.0);
        this.materialYellow.setShininess(100.0);

        // Orange material for First Big Triangle
        this.materialOrange = new CGFappearance(this.scene);
        this.materialOrange.setAmbient(1, 0.6, 0, 1.0);
        this.materialOrange.setDiffuse(1, 0.6, 0, 1.0);
        this.materialOrange.setSpecular(1, 1, 1, 1.0);
        this.materialOrange.setShininess(100.0);

        // Blue material for Second Big Triangle
        this.materialBlue = new CGFappearance(this.scene);
        this.materialBlue.setAmbient(0, 0.5, 1, 1.0);
        this.materialBlue.setDiffuse(0, 0.5, 1, 1.0);
        this.materialBlue.setSpecular(1, 1, 1, 1.0);
        this.materialBlue.setShininess(100.0);
    }

    display() {
        // Diamond
        this.scene.pushMatrix();
        this.scene.customMaterial.apply();
        this.scene.rotate(Math.PI/4, 0, 0, 1);  
        this.scene.translate(1, -2, 0);  
        this.diamond.display();
        this.scene.popMatrix();

        // First small triangle
        this.scene.pushMatrix();
        this.materialPurple.apply();
        this.scene.rotate(3*Math.PI/4, 0, 0, 1);
        this.scene.translate(-1, 0, 0);
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Second small triangle
        this.scene.pushMatrix();
        this.materialRed.apply();
        this.scene.translate(-2.1, -0.7, 0);
        this.scene.rotate(-3*Math.PI/4, 0, 0, 1);
        this.triangleSmall.display();
        this.scene.popMatrix();

        // Regular triangle
        this.scene.pushMatrix();
        this.materialPink.apply();
        this.scene.translate(1.415, 0, 0);
        this.scene.rotate(-Math.PI/4, 0, 0, 1);
        this.triangle.display();
        this.scene.popMatrix();

        // Parallelogram
        this.scene.pushMatrix();  
        this.materialYellow.apply();
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.parallelogram.display();
        this.scene.popMatrix();

        // First big triangle
        this.scene.pushMatrix();  
        this.materialOrange.apply();
        this.scene.translate(-1.4, 0, 0);
        this.scene.rotate(Math.PI/4, 0, 0, 1);
        this.triangleBig.display();
        this.scene.popMatrix();

        // Second big triangle
        this.scene.pushMatrix();  
        this.materialBlue.apply();
        this.scene.rotate(Math.PI, 0, 0, 1);
        this.scene.scale(1, -1, 1);  
        this.scene.translate(0.7, 1.42, 0);
        this.triangleBig.display();
        this.scene.popMatrix();
    }
    
    enableNormalViz() {
        this.diamond.enableNormalViz();
        this.triangle.enableNormalViz();
        this.parallelogram.enableNormalViz();
        this.triangleBig.enableNormalViz();
        this.triangleSmall.enableNormalViz();
    }

    disableNormalViz() {
        this.diamond.disableNormalViz();
        this.triangle.disableNormalViz();
        this.parallelogram.disableNormalViz();
        this.triangleBig.disableNormalViz();
        this.triangleSmall.disableNormalViz();
    }

}