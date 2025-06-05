import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCircle - Draws a circle with n segments
 */
export class MyCircle extends CGFobject {
    /**
     * @param {CGFscene} scene - The CGF scene
     * @param {number} slices - Number of circle slices (more = smoother)
     */
    constructor(scene, slices) {
        super(scene);
        this.slices = slices;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Center vertex
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 0, 1);
        this.texCoords.push(0.5, 0.5);

        // Generate circle vertices
        const angleStep = 2 * Math.PI / this.slices;
        for (let i = 0; i <= this.slices; i++) {
            const angle = i * angleStep;
            const x = Math.cos(angle);
            const y = Math.sin(angle);

            this.vertices.push(x, y, 0);
            this.normals.push(0, 0, 1);
            this.texCoords.push(0.5 + x * 0.5, 0.5 - y * 0.5);
        }

        // Generate triangle indices from center to edge
        for (let i = 1; i <= this.slices; i++) {
            this.indices.push(0, i, i + 1);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}