import { CGFobject } from '../lib/CGF.js';

/**
 * MyQuad
 * @constructor
 * @param scene
 */
export class MyQuad extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        // Define the vertices of a unit square centered at the origin
        this.vertices = [
            -0.5, -0.5, 0,  //  Bottom left
            0.5, -0.5, 0,   //  Bottom right
            0.5, 0.5, 0,    //  Top right
            -0.5, 0.5, 0    //  Top left
        ];

        // Define the indices to form triangles
        this.indices = [
            0, 1, 2,  // First triangle
            2, 3, 0   // Second triangle
        ];

        this.normals = [
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, 1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1,
            0, 0, -1
        ];
        
        // Set the primitive type to triangles
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}