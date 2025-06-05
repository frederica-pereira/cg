import { CGFobject } from '../../lib/CGF.js';

/**
 * MyPyramid - Creates a pyramid primitive with triangular faces
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} slices  - Number of divisions around the Y axis
 * @param {number} stacks  - Number of divisions along the Y axis
 */
export class MyPyramid extends CGFobject {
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

        for (var i = 0; i < this.slices; i++) {
            // All vertices must be declared for each face
            // even if shared with others, as normals differ per face
            var sa = Math.sin(ang);
            var saa = Math.sin(ang + alphaAng);
            var ca = Math.cos(ang);
            var caa = Math.cos(ang + alphaAng);

            this.vertices.push(0, 1, 0);
            this.vertices.push(ca, 0, -sa);
            this.vertices.push(caa, 0, -saa);

            // Triangle normal computed by cross product of two edges
            var normal = [
                saa - sa,
                ca * saa - sa * caa,
                caa - ca
            ];

            // Normal vector normalization
            var nsize = Math.sqrt(
                normal[0] * normal[0] +
                normal[1] * normal[1] +
                normal[2] * normal[2]
            );
            normal[0] /= nsize;
            normal[1] /= nsize;
            normal[2] /= nsize;

            // Push normal once for each vertex of this triangle
            this.normals.push(...normal);
            this.normals.push(...normal);
            this.normals.push(...normal);

            // Texture coordinates for each triangle face
            this.texCoords.push(0.5, 1.0); // Apex (top center)
            this.texCoords.push(0.0, 0.0); // Base vertex 1
            this.texCoords.push(1.0, 0.0); // Base vertex 2

            this.indices.push(3 * i, (3 * i + 1), (3 * i + 2));
            ang += alphaAng;
        }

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