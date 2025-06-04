import { CGFobject } from '../../lib/CGF.js';

/**
 * MyTriangle
 * @param gl {WebGLRenderingContext}
 * @constructor
 */
export class MyTriangle extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
                -1, 1, 0,
                -1, -1, 0,
                1, -1, 0
                ];

        this.indices = [
                0, 1, 2,
                2,1,0
            ];

        // Texture coordinates for triangle
        this.texCoords = [
            0.0, 1.0,   // top left (0)
            0.0, 0.5,   // bottom left (1)
            0.5, 0.5    // bottom right (2)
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
