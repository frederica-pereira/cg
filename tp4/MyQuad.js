import {CGFobject} from '../lib/CGF.js';

/**
 * MyQuad
 * @constructor
 * @param {MyScene} scene - Reference to MyScene object
 * @param {Array} coords - Array of texture coordinates (optional)
 */
export class MyQuad extends CGFobject {
	constructor(scene, coords) {
		super(scene);
		this.initBuffers();
		if (coords != undefined)
			this.updateTexCoords(coords);
	}
	
	initBuffers() {
		this.vertices = [
			-0.5, -0.5, 0,	//0 - Bottom Left
			0.5, -0.5, 0,	//1 - Bottom Right
			-0.5, 0.5, 0,	//2 - Top Left
			0.5, 0.5, 0		//3 - Top Right
		];

		//Counter-clockwise reference of vertices
		this.indices = [
			0, 1, 2,
			1, 3, 2
		];

		//Facing Z positive
		this.normals = [
			0, 0, 1,
			0, 0, 1,
			0, 0, 1,
			0, 0, 1
		];
		
		/*
		Texture coords (s,t) - WebGL coordinate system
		+----------> s
        |
        |
		|
		v
        t
        
        Mapping:
        Bottom Left (0):  s=0, t=1
        Bottom Right (1): s=1, t=1  
        Top Left (2):     s=0, t=0
        Top Right (3):    s=1, t=0
        */

		this.texCoords = [
			0, 1,	// Bottom Left (0)
			1, 1,	// Bottom Right (1)
			0, 0,	// Top Left (2)
			1, 0	// Top Right (3)
		];
		
		this.primitiveType = this.scene.gl.TRIANGLES;
		this.initGLBuffers();
	}

	/**
	 * @method updateTexCoords
	 * Updates the list of texture coordinates of the quad
	 * @param {Array} coords - Array of texture coordinates
	 */
	updateTexCoords(coords) {
		this.texCoords = [...coords];
		this.updateTexCoordsGLBuffers();
	}
}