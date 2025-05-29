import { CGFobject } from '../../lib/CGF.js';
/**
 * MyCylinder
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyCylinder extends CGFobject {
	constructor(scene, slices = 4, stacks = 1) {
        super(scene);
        this.slices = slices;
        this.stacks = stacks;
        
        this.initBuffers();
    }
	

	initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];

		var ang = 0;
        var alphaAng = 2*Math.PI/this.slices;
        var alphaHeight = 1/this.stacks;
        var height = 0;
		var width = 1 / Math.sqrt(2);

        for(var i = 0; i < this.slices; i++){

            var sa = width * Math.sin(ang);
            var ca = width * Math.cos(ang);

            this.vertices.push(ca,  -sa, 0);		//Bottom left
            this.normals.push(ca, -sa, 0);
            this.texCoords.push(i / this.slices, 0);

            ang += alphaAng;
        }
        
        for(var j = 0; j < this.stacks; j++){
            height += alphaHeight;
            for(var i = 0; i < this.slices; i++){

                var sa = width * Math.sin(ang);
                var ca = width * Math.cos(ang);
    
                this.vertices.push(ca,  -sa, height);		//Bottom left
                this.normals.push(ca, -sa, 0);
                this.texCoords.push(i / this.slices, (j + 1) / this.stacks);
    
                this.indices.push(((this.slices*j)+i), ((this.slices*(j+1))+i), ((this.slices*j)+((i+1) % this.slices)), ((this.slices*j)+((i+1) % this.slices)), ((this.slices*(j+1))+i), ((this.slices*(j+1))+((i+1) % this.slices)));

                ang += alphaAng;
            }
        }

        //Top and bottom base
        ang = 0;
        
        for(var i = 0; i < this.slices; i++){

            var sa = width * Math.sin(ang);
            var ca = width * Math.cos(ang);

            this.vertices.push(ca, -sa, 0);		//Face inferior
            this.vertices.push(ca, -sa, height);		//Face superior

            this.normals.push(0, 0, -1);
            this.normals.push(0, 0, 1);
            
            // Texture coordinates for top and bottom faces
            this.texCoords.push((ca + 1) * 0.5, (sa + 1) * 0.5);
            this.texCoords.push((ca + 1) * 0.5, (sa + 1) * 0.5);

            ang += alphaAng;
        }

		this.vertices.push(0, 0, 0);
		this.vertices.push(0, 0, height);

		this.normals.push(0, 0, -1);
		this.normals.push(0, 0, 1);
		
		// Center texture coordinates
		this.texCoords.push(0.5, 0.5);
		this.texCoords.push(0.5, 0.5);

		var centerBottom = this.vertices.length/3 - 2;
		var centerTop = this.vertices.length/3 - 1;

        var startTop = this.slices * (this.stacks + 1);

		for (var i = 0; i < this.slices; i++){
			this.indices.push(centerBottom,startTop+i*2, startTop + (i*2+2)%(this.slices*2) );
			this.indices.push(centerTop, startTop + (i*2+3)%(this.slices*2),startTop+i*2+1 );
		}

        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
    /**
     * Called when user interacts with GUI to change object's complexity.
     * @param {integer} complexity - changes number of slices
     */
    updateBuffers(complexity){
        this.slices = 3 + Math.round(17 * complexity); //complexity varies 0-1, so slices varies 3-20

        // reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
    updateBuffersZ(complexityZ){
        this.stacks = 1 + Math.round(19 * complexityZ); //complexity varies 0-1, so stacks varies 1-20

        // reinitialize buffers
        this.initBuffers();
        this.initNormalVizBuffers();
    }
}
