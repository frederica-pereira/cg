import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';

/**
 * MyDoor - Represents a building door
 */
export class MyDoor extends CGFobject {
    constructor(scene, doorTexture) {
        super(scene);
        this.scene = scene;
        this.doorTexture = doorTexture;

        // Base objects
        this.cube = new MyUnitCube(scene);

        // Frame material (gray matching building)
        this.frameMaterial = new CGFappearance(scene);
        this.frameMaterial.setAmbient(0.6, 0.6, 0.6, 1);
        this.frameMaterial.setDiffuse(0.6, 0.6, 0.6, 1);
        this.frameMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.frameMaterial.setShininess(10);

        // Glass/door panel material (dark)
        this.glassMaterial = new CGFappearance(scene);
        this.glassMaterial.setAmbient(0.2, 0.2, 0.2, 1);
        this.glassMaterial.setDiffuse(0.3, 0.3, 0.3, 1);
        this.glassMaterial.setSpecular(0.8, 0.8, 0.8, 1);
        this.glassMaterial.setShininess(100);
        if (doorTexture) {
            this.glassMaterial.setTexture(doorTexture);
        }

        // Handle material (metallic)
        this.handleMaterial = new CGFappearance(scene);
        this.handleMaterial.setAmbient(0.7, 0.7, 0.5, 1);
        this.handleMaterial.setDiffuse(0.8, 0.8, 0.6, 1);
        this.handleMaterial.setSpecular(1.0, 1.0, 0.8, 1);
        this.handleMaterial.setShininess(100);
    }

    display() {
        this.scene.pushMatrix();

        // Outer frame
        this.frameMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(1.2, 2.2, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Inner frame (recessed)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.02);
        this.scene.scale(1.1, 2.1, 0.08);
        this.cube.display();
        this.scene.popMatrix();

        // Door panel (glass/wood)
        this.glassMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.04);
        this.scene.scale(1.0, 2.0, 0.06);
        this.cube.display();
        this.scene.popMatrix();

        // Central vertical divider
        this.frameMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.05);
        this.scene.scale(0.05, 2.0, 0.04);
        this.cube.display();
        this.scene.popMatrix();

        // Door handle
        this.handleMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0.3, 0, 0.08); // Positioned on right side
        this.scene.scale(0.03, 0.15, 0.08);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }
}