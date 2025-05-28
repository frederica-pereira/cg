import {CGFobject} from '../../lib/CGF.js';

/**
 * MySphere
 * @constructor
 * @param scene - Reference to MyScene object
 * @param slices - number of slices around the Y axis
 * @param stacks - number of stacks from equator to each pole
 */
export class MySphere extends CGFobject {
    constructor(scene, slices, stacks) {
        super(scene);
        this.slices = slices || 8;
        this.stacks = stacks || 6;
        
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
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 1);

        // Generate vertices for each stack (excluding poles)
        for (let stack = 1; stack < 2 * this.stacks; stack++) {
            // Calculate the angle from north pole (0 to PI)
            const phi = stack * stackAngle;
            const y = Math.cos(phi);
            const radiusAtStack = Math.sin(phi);

            for (let slice = 0; slice < this.slices; slice++) {
                const theta = slice * sliceAngle;
                const x = radiusAtStack * Math.cos(theta);
                const z = radiusAtStack * Math.sin(theta);

                // Vertex
                this.vertices.push(x, y, z);
                
                // Normal
                this.normals.push(x, y, z);
                
                // Texture coordinates
                const s = slice / this.slices;
                const t = 1 - (stack / (2 * this.stacks));
                this.texCoords.push(s, t);
            }
        }

        // South pole vertex
        this.vertices.push(0, -1, 0);
        this.normals.push(0, -1, 0);
        this.texCoords.push(0.5, 0);

        // Generate indices

        // North pole triangles
        for (let slice = 0; slice < this.slices; slice++) {
            const next = (slice + 1) % this.slices;
            this.indices.push(0); // North pole
            this.indices.push(1 + slice);
            this.indices.push(1 + next);
        }

        // Middle stacks (quadrilaterals split into triangles)
        for (let stack = 0; stack < 2 * this.stacks - 2; stack++) {
            for (let slice = 0; slice < this.slices; slice++) {
                const current = 1 + stack * this.slices + slice;
                const next = 1 + stack * this.slices + ((slice + 1) % this.slices);
                const currentNext = 1 + (stack + 1) * this.slices + slice;
                const nextNext = 1 + (stack + 1) * this.slices + ((slice + 1) % this.slices);

                // First triangle of the quad
                this.indices.push(current);
                this.indices.push(currentNext);
                this.indices.push(next);

                // Second triangle of the quad
                this.indices.push(next);
                this.indices.push(currentNext);
                this.indices.push(nextNext);
            }
        }

        // South pole triangles
        const southPoleIndex = this.vertices.length / 3 - 1;
        const lastStackStart = 1 + (2 * this.stacks - 2) * this.slices;
        
        for (let slice = 0; slice < this.slices; slice++) {
            const next = (slice + 1) % this.slices;
            this.indices.push(southPoleIndex); // South pole
            this.indices.push(lastStackStart + next);
            this.indices.push(lastStackStart + slice);
        }

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}