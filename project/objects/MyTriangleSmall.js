import { CGFobject } from '../../lib/CGF.js';

/**
 * MyTriangleSmall
 * @param gl {WebGLRenderingContext}
 * @constructor
 */
export class MyTriangleSmall extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        this.vertices = [
                -1, 0, 0,
                0, 1, 0,
                1, 0, 0
                ];

        this.indices = [
                0, 1, 2,
                2,1,0
            ];

        this.normals = [
                0, 0, 1,
                0, 0, 1,
                0, 0, 1,
                0, 0, -1,
                0, 0, -1,
                0, 0, -1
            ];

        // Texture coordinates for small triangle
        this.texCoords = [
            0.25, 0.25,  // left vertex (0)
            0.5, 0.0,    // top vertex (1)
            0.75, 0.25   // right vertex (2)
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
