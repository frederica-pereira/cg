import {CGFobject, CGFappearance, CGFtexture} from '../../lib/CGF.js';
import { MyCone } from './MyCone.js';
import { MyPyramid } from './MyPyramid.js';

export class MyTree extends CGFobject {
    constructor(scene, params = {}) {
        super(scene);
        
        // Default parameters
        const defaults = {
            tiltAngle: 0,           // Rotation in degrees (0 = vertical)
            tiltAxis: 'X',          // Axis of rotation: 'X' or 'Z'
            trunkBaseRadius: 0.5,   // Base radius of the trunk
            treeHeight: 4.0,        // Total height of the tree
            crownColor: [0.2, 0.8, 0.2], // RGB color of crown (default green)
            numPyramids: null       // If null, will be calculated based on crown height
        };
        
        // Merge provided parameters with defaults
        this.params = { ...defaults, ...params };
        
        // Calculate derived parameters
        this.crownHeight = this.params.treeHeight * 0.8; // Crown is 80% of tree height
        this.trunkHeight = this.params.treeHeight - this.crownHeight; // Remaining 20% for trunk
        
        // Calculate number of pyramids based on crown height if not specified
        if (this.params.numPyramids === null) {
            this.numPyramids = Math.max(3, Math.floor(this.crownHeight * 1.5)); // More height = more pyramids
        } else {
            this.numPyramids = this.params.numPyramids;
        }
        
        // Calculate pyramid spacing and sizes
        // Ensure pyramids overlap significantly to prevent any gaps
        this.pyramidSpacing = this.crownHeight / (this.numPyramids + 1.5); // Even tighter spacing
        this.maxPyramidRadius = Math.max(0.6, this.params.trunkBaseRadius * 2.5); // Larger minimum radius
        
        // Create trunk (cone)
        this.trunk = new MyCone(scene, 8, 1); // 8 slices, 1 stack
        
        // Create crown pyramids
        this.pyramids = [];
        for (let i = 0; i < this.numPyramids; i++) {
            this.pyramids.push(new MyPyramid(scene, 4, 1)); // 4 slices, 1 stack
        }
        
        this.initMaterials();
    }
    
    initMaterials() {
        // Load textures
        this.trunkTexture = new CGFtexture(this.scene, "textures/trunk.jpg");
        this.leavesTexture = new CGFtexture(this.scene, "textures/leaves.jpg");
        
        // Brown material for trunk with texture
        this.trunkMaterial = new CGFappearance(this.scene);
        this.trunkMaterial.setAmbient(0.4, 0.2, 0.1, 1.0);
        this.trunkMaterial.setDiffuse(0.6, 0.3, 0.15, 1.0);
        this.trunkMaterial.setSpecular(0.2, 0.1, 0.05, 1.0);
        this.trunkMaterial.setShininess(10.0);
        this.trunkMaterial.setTexture(this.trunkTexture);
        this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        // Parameterized green material for crown with texture
        this.crownMaterial = new CGFappearance(this.scene);
        this.crownMaterial.setAmbient(
            this.params.crownColor[0] * 0.5, 
            this.params.crownColor[1] * 0.5, 
            this.params.crownColor[2] * 0.5, 
            1.0
        );
        this.crownMaterial.setDiffuse(
            this.params.crownColor[0], 
            this.params.crownColor[1], 
            this.params.crownColor[2], 
            1.0
        );
        this.crownMaterial.setSpecular(0.1, 0.3, 0.1, 1.0);
        this.crownMaterial.setShininess(20.0);
        this.crownMaterial.setTexture(this.leavesTexture);
        this.crownMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }
    
    display() {
        this.scene.pushMatrix();
        
        // Apply tilt rotation
        if (this.params.tiltAngle !== 0) {
            if (this.params.tiltAxis === 'X') {
                this.scene.rotate(this.params.tiltAngle * Math.PI / 180, 1, 0, 0);
            } else if (this.params.tiltAxis === 'Z') {
                this.scene.rotate(this.params.tiltAngle * Math.PI / 180, 0, 0, 1);
            }
        }
        
        // Draw trunk
        this.trunkMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(this.params.trunkBaseRadius, this.trunkHeight, this.params.trunkBaseRadius);
        this.trunk.display();
        this.scene.popMatrix();
        
        // Draw crown pyramids - parameterized positioning and sizing
        this.crownMaterial.apply();
        
        for (let i = 0; i < this.numPyramids; i++) {
            this.scene.pushMatrix();
            
            // Calculate height: start at trunk top, go up by pyramid spacing
            let y = this.trunkHeight + (i * this.pyramidSpacing);
            
            // Calculate scale: much more gradual reduction to ensure overlap
            let scaleFactor = 1.0 - (i / (this.numPyramids - 1)) * 0.35; // Reduces to 65% instead of 50%
            let scale = this.maxPyramidRadius * scaleFactor;
            
            // Higher minimum scale to prevent gaps
            scale = Math.max(scale, 0.4);
            
            this.scene.translate(0, y, 0);
            this.scene.scale(scale, scale, scale);
            this.pyramids[i].display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
}
