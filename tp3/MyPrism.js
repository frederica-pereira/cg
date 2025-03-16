import { CGFobject } from '../lib/CGF.js';
/**
 * MyPrism
 * @constructor
 * @param scene - Reference to MyScene object
 */
export class MyPrism extends CGFobject {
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

		var ang = 0;
        var alphaAng = 2*Math.PI/this.slices;
		var height = 0;
        var alphaHeight = 1/this.stacks;
		var width = 1 / Math.sqrt(2);

        var NV = 4;
        
        for(var j = 0; j < this.stacks; j++){
            for(var i = 0; i < this.slices; i++){
                // All vertices have to be declared for a given face
                // even if they are shared with others, as the normals 
                // in each face will be different

                var sa = width * Math.sin(ang);
                var saa = width * Math.sin(ang+alphaAng);
                var ca = width * Math.cos(ang);
                var caa = width * Math.cos(ang+alphaAng);

                //this.vertices.push(ca, -sa, height+alphaHeight);		//Face superior
                //this.vertices.push(ca, -sa, height);		//Face inferior
                this.vertices.push(ca, -sa, height+alphaHeight);		//Top left
                this.vertices.push(caa, -saa, height+alphaHeight);	//Top right
                this.vertices.push(ca,  -sa, height);		//Bottom left
                this.vertices.push(caa, -saa, height);	//Bottom right

                // triangle normal computed by cross product of two edges
                var normal= [
                    saa-sa,
                    caa-ca,
                    0
                ];

                // normalization
                var nsize=Math.sqrt(
                    normal[0]*normal[0]+
                    normal[1]*normal[1]+
                    normal[2]*normal[2]
                    );
                normal[0]/=nsize;
                normal[1]/=nsize;
                normal[2]/=nsize;

                // push normal once for each vertex of this triangle
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);
                this.normals.push(...normal);

                this.indices.push(((NV*this.slices*j)+NV*i), ((NV*this.slices*j)+NV*i+1), ((NV*this.slices*j)+NV*i+2), ((NV*this.slices*j)+NV*i+2), ((NV*this.slices*j)+NV*i+1), ((NV*this.slices*j)+NV*i+3));

                ang += alphaAng;
            }
            height += alphaHeight;
        }   

        //Top and bottom base
        ang = 0;
        for(var i = 0; i < this.slices; i++){
            // All vertices have to be declared for a given face
            // even if they are shared with others, as the normals 
            // in each face will be different

            var sa = width * Math.sin(ang);
            var saa = width * Math.sin(ang+alphaAng);
            var ca = width * Math.cos(ang);
            var caa = width * Math.cos(ang+alphaAng);

            this.vertices.push(ca, -sa, 0);		//Face inferior
            this.vertices.push(ca, -sa, height);		//Face superior

            this.normals.push(0, 0, -1);
            this.normals.push(0, 0, 1);

            ang += alphaAng;
        }

		this.vertices.push(0, 0, 0);
		this.vertices.push(0, 0, height);

		this.normals.push(0, 0, -1);
		this.normals.push(0, 0, 1);

		var centerBottom = this.vertices.length/3 - 2;
		var centerTop = this.vertices.length/3 - 1;

        var startTop = NV * this.slices * this.stacks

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
        this.slices = 3 + Math.round(9 * complexity); //complexity varies 0-1, so slices varies 3-12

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

