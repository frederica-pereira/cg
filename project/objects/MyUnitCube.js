import {CGFobject} from '../../lib/CGF.js';

/**
 * MyUnitCube
 * @constructor
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
            // Front face
            -0.5, -0.5,  0.5,
            0.5, -0.5,  0.5,
            -0.5,  0.5,  0.5,
            0.5,  0.5,  0.5,

            // Back face
            -0.5, -0.5, -0.5,
            0.5, -0.5, -0.5,
            -0.5,  0.5, -0.5,
            0.5,  0.5, -0.5,
        ];

        this.indices = [
            // Front
            0, 1, 2, 1, 3, 2,
            // Right
            1, 5, 3, 5, 7, 3,
            // Back
            5, 4, 7, 4, 6, 7,
            // Left
            4, 0, 6, 0, 2, 6,
            // Top
            2, 3, 6, 3, 7, 6,
            // Bottom
            4, 5, 0, 5, 1, 0
        ];

        this.normals = [
            // Front
            0, 0, 1,  0, 0, 1,  0, 0, 1,  0, 0, 1,
            // Back
            0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1,
            // Right
            1, 0, 0,  1, 0, 0,  1, 0, 0,  1, 0, 0,
            // Left
            -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0,
            // Top
            0, 1, 0,  0, 1, 0,  0, 1, 0,  0, 1, 0,
            // Bottom
            0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0,
        ];

        this.texCoords = [
            // Front
            0, 1, 1, 1, 0, 0, 1, 0,
            // Back
            1, 1, 0, 1, 1, 0, 0, 0,
            // Right
            0, 1, 1, 1, 0, 0, 1, 0,
            // Left
            1, 1, 0, 1, 1, 0, 0, 0,
            // Top
            0, 1, 1, 1, 0, 0, 1, 0,
            // Bottom
            1, 1, 0, 1, 1, 0, 0, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

}
