import { CGFobject } from '../lib/CGF.js';

/**
 * MyPlane - Creates a subdivided plane with configurable texture coordinates
 * 
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} nDivs   - Number of divisions in both directions of the surface
 * @param {number} minS    - Minimum texture coordinate in S
 * @param {number} maxS    - Maximum texture coordinate in S
 * @param {number} minT    - Minimum texture coordinate in T
 * @param {number} maxT    - Maximum texture coordinate in T
 */
export class MyPlane extends CGFobject {
    constructor(scene, nrDivs, minS, maxS, minT, maxT) {
        super(scene);

        // Set divisions to 1 if not provided
        nrDivs = typeof nrDivs !== 'undefined' ? nrDivs : 1;
        this.nrDivs = nrDivs;
        this.patchLength = 1.0 / nrDivs;

        // Set texture coordinate bounds
        this.minS = minS || 0;
        this.maxS = maxS || 1;
        this.minT = minT || 0;
        this.maxT = maxT || 1;

        // Calculate texture coordinate increments
        this.q = (this.maxS - this.minS) / this.nrDivs;
        this.w = (this.maxT - this.minT) / this.nrDivs;

        this.initBuffers();
    }

    initBuffers() {
        // Generate vertices, normals, and texture coordinates
        this.vertices = [];
        this.normals = [];
        this.texCoords = [];

        var yCoord = 0.5;

        // Generate vertex grid
        for (var j = 0; j <= this.nrDivs; j++) {
            var xCoord = -0.5;
            for (var i = 0; i <= this.nrDivs; i++) {
                this.vertices.push(xCoord, yCoord, 0);
                this.normals.push(0, 0, 1);
                this.texCoords.push(this.minS + i * this.q, this.minT + j * this.w);
                xCoord += this.patchLength;
            }
            yCoord -= this.patchLength;
        }

        // Generate triangle strip indices
        this.indices = [];
        var ind = 0;

        for (var j = 0; j < this.nrDivs; j++) {
            for (var i = 0; i <= this.nrDivs; i++) {
                this.indices.push(ind);
                this.indices.push(ind + this.nrDivs + 1);
                ind++;
            }
            // Add degenerate triangles for strip continuation
            if (j + 1 < this.nrDivs) {
                this.indices.push(ind + this.nrDivs);
                this.indices.push(ind);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLE_STRIP;
        this.initGLBuffers();
    }

    /**
     * Sets rendering mode to filled triangles
     */
    setFillMode() {
        this.primitiveType = this.scene.gl.TRIANGLE_STRIP;
    }

    /**
     * Sets rendering mode to wireframe lines
     */
    setLineMode() {
        this.primitiveType = this.scene.gl.LINES;
    }
}