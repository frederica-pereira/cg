import {CGFobject} from '../../lib/CGF.js';
import { MyTree } from './MyTree.js';

export class MyForest extends CGFobject {
    constructor(scene, rows = 3, columns = 4, forestWidth = 10, forestDepth = 8) {
        super(scene);
        
        this.rows = rows;
        this.columns = columns;
        this.forestWidth = forestWidth;
        this.forestDepth = forestDepth;
        
        // Calculate spacing between trees
        this.spacingX = this.forestWidth / (this.columns - 1);
        this.spacingZ = this.forestDepth / (this.rows - 1);
        
        // Generate the forest with random trees
        this.generateForest();
    }
    
    generateForest() {
        this.trees = [];
        this.treePositions = [];
        
        for (let row = 0; row < this.rows; row++) {
            this.trees[row] = [];
            this.treePositions[row] = [];
            
            for (let col = 0; col < this.columns; col++) {
                // Calculate base position in the grid
                let baseX = col * this.spacingX - (this.forestWidth / 2);
                let baseZ = row * this.spacingZ - (this.forestDepth / 2);
                
                // Add random offset to position (within 30% of spacing)
                let offsetRange = Math.min(this.spacingX, this.spacingZ) * 0.3;
                let offsetX = (Math.random() - 0.5) * offsetRange;
                let offsetZ = (Math.random() - 0.5) * offsetRange;
                
                let finalX = baseX + offsetX;
                let finalZ = baseZ + offsetZ;
                
                // Store position
                this.treePositions[row][col] = { x: finalX, z: finalZ };
                
                // Generate random tree parameters
                let randomParams = this.generateRandomTreeParams();
                
                // Create tree with random parameters
                this.trees[row][col] = new MyTree(this.scene, randomParams);
            }
        }
    }
    
    generateRandomTreeParams() {
        return {
            // Random tilt: 0 to 15 degrees
            tiltAngle: Math.random() * 15,
            
            // Random axis (50% chance for each)
            tiltAxis: Math.random() > 0.5 ? 'X' : 'Z',
            
            // Random trunk radius: 0.2 to 0.8
            trunkBaseRadius: 0.2 + Math.random() * 0.6,
            
            // Random tree height: 2.5 to 6.0
            treeHeight: 2.5 + Math.random() * 3.5,
            
            // Random green color variations
            crownColor: [
                0.1 + Math.random() * 0.3,  // Red: 0.1 to 0.4
                0.5 + Math.random() * 0.4,  // Green: 0.5 to 0.9  
                0.1 + Math.random() * 0.4   // Blue: 0.1 to 0.5
            ]
        };
    }
    
    display() {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.columns; col++) {
                this.scene.pushMatrix();
                
                // Position the tree
                let pos = this.treePositions[row][col];
                this.scene.translate(pos.x, 0, pos.z);
                
                // Display the tree
                this.trees[row][col].display();
                
                this.scene.popMatrix();
            }
        }
    }
}
