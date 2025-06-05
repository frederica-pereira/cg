import { CGFobject } from '../../lib/CGF.js';

/**
 * MyCylinder - Creates a cylinder primitive
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} slices - Number of divisions around the circumference
 * @param {number} stacks - Number of divisions along the height
 */
export class MyCylinder extends CGFobject {
    constructor(scene, slices = 4, stacks = 1) {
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
        var alphaHeight = 1 / this.stacks;
        var height = 0;
        var width = 1 / Math.sqrt(2);

        // Generate bottom ring vertices
        for (var i = 0; i < this.slices; i++) {
            var sa = width * Math.sin(ang);
            var ca = width * Math.cos(ang);
            this.vertices.push(ca, -sa, 0);
            this.normals.push(ca, -sa, 0);
            this.texCoords.push(i / this.slices, 0);
            ang += alphaAng;
        }

        // Generate cylinder body vertices and faces
        for (var j = 0; j < this.stacks; j++) {
            height += alphaHeight;
            for (var i = 0; i < this.slices; i++) {
                var sa = width * Math.sin(ang);
                var ca = width * Math.cos(ang);
                this.vertices.push(ca, -sa, height);
                this.normals.push(ca, -sa, 0);
                this.texCoords.push(i / this.slices, (j + 1) / this.stacks);

                // Create quad faces as two triangles
                this.indices.push(
                    ((this.slices * j) + i),
                    ((this.slices * (j + 1)) + i),
                    ((this.slices * j) + ((i + 1) % this.slices)),
                    ((this.slices * j) + ((i + 1) % this.slices)),
                    ((this.slices * (j + 1)) + i),
                    ((this.slices * (j + 1)) + ((i + 1) % this.slices))
                );
                ang += alphaAng;
            }
        }

        // Generate top and bottom face vertices
        ang = 0;
        for (var i = 0; i < this.slices; i++) {
            var sa = width * Math.sin(ang);
            var ca = width * Math.cos(ang);
            this.vertices.push(ca, -sa, 0); // Bottom face
            this.vertices.push(ca, -sa, height); // Top face
            this.normals.push(0, 0, -1);
            this.normals.push(0, 0, 1);

            // Texture coordinates for top and bottom faces
            this.texCoords.push((ca + 1) * 0.5, (sa + 1) * 0.5);
            this.texCoords.push((ca + 1) * 0.5, (sa + 1) * 0.5);
            ang += alphaAng;
        }

        // Center vertices for top and bottom faces
        this.vertices.push(0, 0, 0);
        this.vertices.push(0, 0, height);
        this.normals.push(0, 0, -1);
        this.normals.push(0, 0, 1);

        // Center texture coordinates
        this.texCoords.push(0.5, 0.5);
        this.texCoords.push(0.5, 0.5);

        var centerBottom = this.vertices.length / 3 - 2;
        var centerTop = this.vertices.length / 3 - 1;
        var startTop = this.slices * (this.stacks + 1);

        // Generate triangular faces for top and bottom
        for (var i = 0; i < this.slices; i++) {
            this.indices.push(centerBottom, startTop + i * 2, startTop + (i * 2 + 2) % (this.slices * 2));
            this.indices.push(centerTop, startTop + (i * 2 + 3) % (this.slices * 2), startTop + i * 2 + 1);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
     * Updates buffers when user changes object complexity
     * @param {number} complexity - Changes number of slices (0-1 range)
     */
    updateBuffers(complexity) {
        this.slices = 3 + Math.round(17 * complexity); // Complexity 0-1, slices 3-20

        // Reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }

    /**
     * Updates buffers when user changes Z complexity
     * @param {number} complexityZ - Changes number of stacks (0-1 range)
     */
    updateBuffersZ(complexityZ) {
        this.stacks = 1 + Math.round(19 * complexityZ); // Complexity 0-1, stacks 1-20

        // Reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}