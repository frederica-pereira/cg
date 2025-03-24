import {CGFobject} from '../lib/CGF.js';
/**
 * MyTriangleSmall
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyTriangleSmall extends CGFobject {
	constructor(scene, texCoords) {
		super(scene);
		this.texCoords = texCoords;
		this.initBuffers();
        this.initNormalVizBuffers();
	}
	
	initBuffers() {
		this.vertices = [
			-1, 0, 0,	//0
			1, 0, 0,	//1
			0, 1, 0,	//2
			
			-1, 0, 0,	//0 3
			1, 0, 0,	//1 4
			0, 1, 0		//2 5
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 1, 2,
			3, 5, 4
		];

		this.normals = [
			0, 0, 1,
			0, 0, 1,
			0, 0, 1,
			0, 0, -1,
			0, 0, -1,
			0, 0, -1
		];

		// Check if custom texture coordinates were provided
		if (!this.texCoords) {
			this.texCoords = [
				0, 0,    // for vertex 0
				1, 0,    // for vertex 1
				0.5, 0.5,// for vertex 2
				0, 0,    // for vertex 3
				1, 0,    // for vertex 4
				0.5, 0.5 // for vertex 5
			];
		}

		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}
}

