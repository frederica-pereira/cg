import { CGFobject } from '../../lib/CGF.js';

/**
 * MySphere - Creates a sphere primitive with configurable detail
 * @param {CGFscene} scene - Reference to MyScene object
 * @param {number} slices  - Number of slices around the Y axis
 * @param {number} stacks  - Number of stacks from equator to each pole
 */
export class MySphere extends CGFobject {
    /**
     * @param {CGFscene} scene
     * @param {number} slices
     * @param {number} stacks
     * @param {boolean} inverted - If true, inverts faces (for panoramas)
     */
    constructor(scene, slices, stacks, inverted = false) {
        super(scene);
        this.slices = slices || 8;
        this.stacks = stacks || 6;
        this.inverted = inverted;
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

        // Angular increments
        const sliceAngle = 2 * Math.PI / this.slices;
        const stackAngle = Math.PI / (2 * this.stacks); // From equator to pole

        // Generate vertices, normals and texture coordinates
        
        // North pole vertex
        this.vertices.push(0, 1, 0);
        this.normals.push(0, this.inverted ? -1 : 1, 0);
        this.texCoords.push(0.5, 0); // Top center of texture

        // Generate vertices for each stack (excluding poles)
        for (let stack = 1; stack < 2 * this.stacks; stack++) {
            // Calculate angle from north pole (0 to PI)
            const phi = stack * stackAngle;
            const y = Math.cos(phi);
            const radiusAtStack = Math.sin(phi);

            for (let slice = 0; slice <= this.slices; slice++) { // Include closing vertex
                const theta = slice * sliceAngle;
                const x = radiusAtStack * Math.cos(theta);
                const z = radiusAtStack * Math.sin(theta);

                // Vertex position
                this.vertices.push(x, y, z);
                
                // Normal vector (inverted if needed)
                if (this.inverted) {
                    this.normals.push(-x, -y, -z);
                } else {
                    this.normals.push(x, y, z);
                }
                
                // Texture coordinates
                const s = slice / this.slices;       // Horizontal: 0 to 1
                const t = stack / (2 * this.stacks); // Vertical: corrected formula
                this.texCoords.push(s, t);
            }
        }

        // South pole vertex
        this.vertices.push(0, -1, 0);
        this.normals.push(0, this.inverted ? 1 : -1, 0);
        this.texCoords.push(0.5, 1); // Bottom center of texture

        // Generate triangle indices

        // North pole triangles
        for (let slice = 0; slice < this.slices; slice++) {
            if (this.inverted) {
                this.indices.push(0, 2 + slice, 1 + slice);
            } else {
                this.indices.push(0, 1 + slice, 2 + slice);
            }
        }

        // Middle stacks (quadrilaterals split into triangles)
        const vertsPerStack = this.slices + 1;
        for (let stack = 0; stack < 2 * this.stacks - 2; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const current = 1 + stack * vertsPerStack + slice;
                const next = current + 1;
                const currentNext = current + vertsPerStack;
                const nextNext = currentNext + 1;

                if (this.inverted) {
                    // Inverted winding order
                    this.indices.push(current, next, currentNext);
                    this.indices.push(next, nextNext, currentNext);
                } else {
                    // Normal winding order
                    this.indices.push(current, currentNext, next);
                    this.indices.push(next, currentNext, nextNext);
                }
            }
        }

        // South pole triangles
        const southPoleIndex = this.vertices.length / 3 - 1;
        const lastStackStart = 1 + (2 * this.stacks - 2) * vertsPerStack;
        
        for (let slice = 0; slice < this.slices; slice++) {
            if (this.inverted) {
                this.indices.push(southPoleIndex, lastStackStart + slice, lastStackStart + slice + 1);
            } else {
                this.indices.push(southPoleIndex, lastStackStart + slice + 1, lastStackStart + slice);
            }
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}