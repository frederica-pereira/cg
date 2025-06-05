import {CGFobject} from '../../lib/CGF.js';

export class MyLakeGeometry extends CGFobject {
    constructor(scene, radius = 5, segments = 32, irregularity = 0.3) {
        super(scene);
        
        this.radius = radius;
        this.segments = segments;
        this.irregularity = irregularity; // How much the shape deviates from perfect circle
        
        this.initBuffers();
    }
    
    initBuffers() {
        this.vertices = [];
        this.indices = [];
        this.normals = [];
        this.texCoords = [];
        
        // Center vertex
        this.vertices.push(0, 0, 0);
        this.normals.push(0, 1, 0);
        this.texCoords.push(0.5, 0.5);
        
        // Create irregular circular vertices
        const angleStep = (2 * Math.PI) / this.segments;
        
        for (let i = 0; i < this.segments; i++) {
            const angle = i * angleStep;
            
            // Add irregularity to radius for natural lake shape
            const radiusVariation = 1.0 + (Math.random() - 0.5) * this.irregularity;
            const currentRadius = this.radius * radiusVariation;
            
            // Add minimal noise to angle for subtle organic shape
            const angleNoise = (Math.random() - 0.5) * 0.02; // Very small noise
            const finalAngle = angle + angleNoise;
            
            const x = Math.cos(finalAngle) * currentRadius;
            const z = Math.sin(finalAngle) * currentRadius;
            
            this.vertices.push(x, 0, z);
            this.normals.push(0, 1, 0);
            
            // Texture coordinates from center to edge
            const texX = 0.5 + (x / (this.radius * 1.2)) * 0.5;
            const texZ = 0.5 + (z / (this.radius * 1.2)) * 0.5;
            this.texCoords.push(texX, texZ);
        }
        
        // Create triangular faces from center to edge (fix the indexing)
        for (let i = 0; i < this.segments; i++) {
            const nextIndex = (i + 1) % this.segments; // Wrap around to close the circle
            
            // Triangle from center to two consecutive edge vertices
            this.indices.push(0);                // Center
            this.indices.push(i + 1);           // Current edge vertex
            this.indices.push(nextIndex + 1);   // Next edge vertex
            
            // Reverse winding for back face
            this.indices.push(0);                // Center
            this.indices.push(nextIndex + 1);   // Next edge vertex
            this.indices.push(i + 1);           // Current edge vertex
        }
        
        this.primitiveType = this.scene.gl.TRIANGLES;
        this.initGLBuffers();
    }
}
