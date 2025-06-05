import { CGFappearance, CGFobject } from '../../lib/CGF.js';

/**
 * MyWindow - Represents a texture-based window
 */
export class MyWindow extends CGFobject {
    /**
     * @param {CGFscene} scene     - Reference to MyScene object
     * @param {CGFtexture} texture - Window texture
     * @param {number} width       - Window width
     * @param {number} height      - Window height
     */
    constructor(scene, texture, width = 1, height = 1.5) {
        super(scene);
        this.scene = scene;
        this.width = width;
        this.height = height;

        // Create window material with texture
        this.material = new CGFappearance(scene);
        this.material.setTexture(texture);
        this.material.setTextureWrap('REPEAT', 'REPEAT');
        this.material.setAmbient(0.8, 0.8, 0.8, 1);
        this.material.setDiffuse(0.9, 0.9, 0.9, 1);
        this.material.setSpecular(0.1, 0.1, 0.1, 1);
        this.material.setShininess(10.0);

        this.initBuffers();
    }

    initBuffers() {
        // Define rectangle vertices
        this.vertices = [
            -this.width/2, -this.height/2, 0, // Bottom left
            this.width/2, -this.height/2, 0,  // Bottom right
            -this.width/2, this.height/2, 0,  // Top left
            this.width/2, this.height/2, 0    // Top right
        ];

        // Define triangle indices for two triangles
        this.indices = [
            0, 1, 2,
            1, 3, 2
        ];

        // Define normals pointing outward
        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1
        ];

        // Define texture coordinates
        this.texCoords = [
            0, 1, // Bottom left
            1, 1, // Bottom right
            0, 0, // Top left
            1, 0  // Top right
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Displays the window with applied material
     */
    display() {
        this.material.apply();
        super.display();
    }
}