import { CGFobject } from '../lib/CGF.js';

/**
 * MyUnitCube
 * @constructor
 * @param scene
 */
export class MyUnitCube extends CGFobject {
    constructor(scene) {
        super(scene);
        this.initBuffers();
    }

    initBuffers() {
        // Cube is centered at origin with side length of 1
        // Coordinates range from -0.5 to 0.5 on each axis
        this.vertices = [
            // Front face vertices (z = 0.5)
            -0.5, -0.5, 0.5,    
            0.5, -0.5, 0.5,     
            0.5, 0.5, 0.5,      
            -0.5, 0.5, 0.5,     
            
            // Back face vertices (z = -0.5)
            -0.5, -0.5, -0.5,   
            0.5, -0.5, -0.5,    
            0.5, 0.5, -0.5,     
            -0.5, 0.5, -0.5     
        ];

        // Defining the triangles
        this.indices = [
            // Front face
            0, 1, 2,
            2, 3, 0,
            
            // Right face
            1, 5, 6,
            6, 2, 1,
            
            // Back face
            5, 4, 7,
            7, 6, 5,
            
            // Left face
            4, 0, 3,
            3, 7, 4,
            
            // Top face
            3, 2, 6,
            6, 7, 3,
            
            // Bottom face
            0, 4, 5,
            5, 1, 0
        ];

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}