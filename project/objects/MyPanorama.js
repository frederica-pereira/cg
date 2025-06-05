import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyPanorama - 360° panorama using inverted sphere
 */
export class MyPanorama extends CGFobject {
    /**
     * @param {CGFscene} scene - The CGF scene
     * @param {CGFtexture} texture - Equirectangular panoramic texture
     */
    constructor(scene, texture) {
        super(scene);
        this.scene = scene;
        this.texture = texture;

        // Create inverted sphere for panorama using MySphere
        // More details for smooth panorama
        this.sphere = new MySphere(scene, 32, 16, true); // 32 slices, 16 stacks, inverted

        // Material with only emissive component (as per guide)
        this.material = new CGFappearance(scene);
        this.material.setAmbient(0, 0, 0, 1);        // No ambient
        this.material.setDiffuse(0, 0, 0, 1);        // No diffuse
        this.material.setSpecular(0, 0, 0, 1);       // No specular
        this.material.setEmission(0.8, 0.8, 0.8, 1); // Gray emissive for testing
        this.material.setShininess(1);

        // Apply panoramic texture if it exists
        if (this.texture) {
            this.material.setTexture(this.texture);
            this.material.setEmission(1, 1, 1, 1);   // Full white if texture exists
        }

        // Test material
        this.testMaterial = new CGFappearance(scene);
        this.testMaterial.setAmbient(0.2, 0.4, 0.8, 1);
        this.testMaterial.setDiffuse(0.2, 0.4, 0.8, 1);
        this.testMaterial.setEmission(0.3, 0.3, 0.3, 1);
    }

    display() {
        this.scene.pushMatrix();

        // Move panorama to camera position (infinity illusion)
        const cameraPos = this.scene.camera.position;
        this.scene.translate(cameraPos[0], cameraPos[1], cameraPos[2]);

        // Use test material if no texture available
        if (this.texture) {
            this.material.apply();
        } else {
            this.testMaterial.apply();
        }

        // Draw sphere with 200 unit radius (as per guide)
        this.scene.scale(200, 200, 200);
        this.sphere.display();

        this.scene.popMatrix();
    }
}