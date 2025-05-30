import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MyUnitCube } from './MyUnitCube.js';

/**
 * MyDoor - representa uma porta do edifício
 */
export class MyDoor extends CGFobject {
    constructor(scene, doorTexture) {
        super(scene);
        this.scene = scene;
        this.doorTexture = doorTexture;

        // Objetos base
        this.cube = new MyUnitCube(scene);

        // Material da moldura (cinza igual ao edifício)
        this.frameMaterial = new CGFappearance(scene);
        this.frameMaterial.setAmbient(0.6, 0.6, 0.6, 1);
        this.frameMaterial.setDiffuse(0.6, 0.6, 0.6, 1);
        this.frameMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.frameMaterial.setShininess(10);

        // Material do vidro/porta (escuro)
        this.glassMaterial = new CGFappearance(scene);
        this.glassMaterial.setAmbient(0.2, 0.2, 0.2, 1);
        this.glassMaterial.setDiffuse(0.3, 0.3, 0.3, 1);
        this.glassMaterial.setSpecular(0.8, 0.8, 0.8, 1);
        this.glassMaterial.setShininess(100);
        if (doorTexture) {
            this.glassMaterial.setTexture(doorTexture);
        }

        // Material do puxador (metálico)
        this.handleMaterial = new CGFappearance(scene);
        this.handleMaterial.setAmbient(0.7, 0.7, 0.5, 1);
        this.handleMaterial.setDiffuse(0.8, 0.8, 0.6, 1);
        this.handleMaterial.setSpecular(1.0, 1.0, 0.8, 1);
        this.handleMaterial.setShininess(100);
    }

    display() {
        this.scene.pushMatrix();

        // Moldura externa
        this.frameMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(1.2, 2.2, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Moldura interna (recesso)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.02);
        this.scene.scale(1.1, 2.1, 0.08);
        this.cube.display();
        this.scene.popMatrix();

        // Painel da porta (vidro/madeira)
        this.glassMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.04);
        this.scene.scale(1.0, 2.0, 0.06);
        this.cube.display();
        this.scene.popMatrix();

        // Divisória vertical central
        this.frameMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.05);
        this.scene.scale(0.05, 2.0, 0.04);
        this.cube.display();
        this.scene.popMatrix();

        // Puxador
        this.handleMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0.3, 0, 0.08); // Posicionado no lado direito
        this.scene.scale(0.03, 0.15, 0.08);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }
}