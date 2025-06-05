import { CGFobject, CGFappearance, CGFtexture } from '../../lib/CGF.js';
import { MyCone } from './MyCone.js';
import { MyPyramid } from './MyPyramid.js';

/**
 * MyTree - Creates a customizable tree with textured trunk and layered crown
 */
export class MyTree extends CGFobject {
    constructor(scene, params = {}) {
        super(scene);
        
        // Default tree parameters
        const defaults = {
            tiltAngle: 0,                // Rotation in degrees (0 = vertical)
            tiltAxis: 'X',               // Axis of rotation: 'X' or 'Z'
            trunkBaseRadius: 0.5,        // Base radius of the trunk
            treeHeight: 4.0,             // Total height of the tree
            crownColor: [0.2, 0.8, 0.2], // RGB color of crown (default green)
            numPyramids: null            // If null, calculated based on crown height
        };
        
        // Merge provided parameters with defaults
        this.params = { ...defaults, ...params };
        
        // Calculate derived dimensions
        this.crownHeight = this.params.treeHeight * 0.8; // Crown is 80% of tree height
        this.trunkHeight = this.params.treeHeight - this.crownHeight; // Remaining 20% for trunk
        
        // Calculate number of pyramids for crown layers
        if (this.params.numPyramids === null) {
            this.numPyramids = Math.max(3, Math.floor(this.crownHeight * 1.5)); // More height = more pyramids
        } else {
            this.numPyramids = this.params.numPyramids;
        }
        
        // Calculate pyramid spacing and sizes
        // Ensure pyramids overlap significantly to prevent gaps
        this.pyramidSpacing = this.crownHeight / (this.numPyramids + 1.5); // Tight spacing
        this.maxPyramidRadius = Math.max(0.6, this.params.trunkBaseRadius * 2.5); // Larger minimum radius
        
        // Create trunk (cone primitive)
        this.trunk = new MyCone(scene, 8, 1); // 8 slices, 1 stack
        
        // Create crown pyramids for layered foliage
        this.pyramids = [];
        for (let i = 0; i < this.numPyramids; i++) {
            this.pyramids.push(new MyPyramid(scene, 4, 1)); // 4 slices, 1 stack
        }
        
        this.initMaterials();
    }
    
    initMaterials() {
        // Load tree textures
        this.trunkTexture = new CGFtexture(this.scene, "textures/trunk.jpg");
        this.leavesTexture = new CGFtexture(this.scene, "textures/leaves.jpg");
        
        // Brown material for trunk with bark texture
        this.trunkMaterial = new CGFappearance(this.scene);
        this.trunkMaterial.setAmbient(0.4, 0.2, 0.1, 1.0);
        this.trunkMaterial.setDiffuse(0.6, 0.3, 0.15, 1.0);
        this.trunkMaterial.setSpecular(0.2, 0.1, 0.05, 1.0);
        this.trunkMaterial.setShininess(10.0);
        this.trunkMaterial.setTexture(this.trunkTexture);
        this.trunkMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        // Parameterized green material for crown with leaf texture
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
        
        // Apply tree tilt rotation
        if (this.params.tiltAngle !== 0) {
            if (this.params.tiltAxis === 'X') {
                this.scene.rotate(this.params.tiltAngle * Math.PI / 180, 1, 0, 0);
            } else if (this.params.tiltAxis === 'Z') {
                this.scene.rotate(this.params.tiltAngle * Math.PI / 180, 0, 0, 1);
            }
        }
        
        // Render trunk
        this.trunkMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(this.params.trunkBaseRadius, this.trunkHeight, this.params.trunkBaseRadius);
        this.trunk.display();
        this.scene.popMatrix();
        
        // Render layered crown pyramids
        this.crownMaterial.apply();
        
        for (let i = 0; i < this.numPyramids; i++) {
            this.scene.pushMatrix();
            
            // Position pyramid: start at trunk top, space vertically
            let y = this.trunkHeight + (i * this.pyramidSpacing);
            
            // Scale pyramid: gradual reduction from bottom to top
            let scaleFactor = 1.0 - (i / (this.numPyramids - 1)) * 0.35; 
            let scale = this.maxPyramidRadius * scaleFactor;
            
            // Minimum scale to prevent gaps between layers
            scale = Math.max(scale, 0.4);
            
            this.scene.translate(0, y, 0);
            this.scene.scale(scale, scale, scale);
            this.pyramids[i].display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
}