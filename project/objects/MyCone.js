import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCone - Creates a cone primitive
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} slices - Number of divisions around the Y axis
 * @param {number} stacks - Number of divisions along the Y axis
 */
export class MyCone extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        var ang = 0;
        var alphaAng = 2 * Math.PI / this.slices;

        // Generate base circle vertices
        for (var i = 0; i < this.slices; i++) {
            this.vertices.push(Math.cos(ang), 0, -Math.sin(ang));
            this.indices.push(i, (i + 1) % this.slices, this.slices);
            this.normals.push(Math.cos(ang), Math.cos(Math.PI / 4.0), -Math.sin(ang));
            
            // Texture coordinates for base circle
            this.texCoords.push((Math.cos(ang) + 1) * 0.5, (Math.sin(ang) + 1) * 0.5);
            ang += alphaAng;
        }

        // Apex vertex
        this.vertices.push(0, 1, 0);
        this.normals.push(0, 1, 0);
        
        // Texture coordinate for apex
        this.texCoords.push(0.5, 0.5);

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Updates buffers when user changes object complexity
     * @param {number} complexity - Changes number of slices (0-1 range)
     */
    updateBuffers(complexity) {
        this.slices = 3 + Math.round(9 * complexity); // Complexity 0-1, slices 3-12
        
        // Reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}