import { CGFobject } from '../lib/CGF.js';

/**
 * MyObject
 * @param gl {WebGLRenderingContext}
 * @constructor
 */
export class MyParallelogram extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
                0, 0, 0,
                1, 1, 0,
                2, 0, 0,
                3, 1, 0
                ];

        this.indices = [
                0, 1, 2,
                1, 3, 2,
                0, 2, 1,
                3, 1, 2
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

        // Texture coordinates for parallelogram
        this.texCoords = [
            0.25, 1.0,   // bottom left (0)
            0.5, 0.75,   // top left (1)
            0.75, 1.0,   // bottom right (2)
            1.0, 0.75    // top right (3)
        ];
            
        this.primitiveType=this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }

    /**
	 * @method updateTexCoords
	 * Updates the list of texture coordinates
	 * @param {Array} coords - Array of texture coordinates
	 */
	updateTexCoords(coords) {
		this.texCoords = [...coords];
		this.updateTexCoordsGLBuffers();
	}
}