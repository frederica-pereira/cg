import { CGFobject, CGFappearance, CGFtexture, CGFshader } from '../../lib/CGF.js';
import { MyTriangle } from './MyTriangle.js';
import { MyTriangleBig } from './MyTriangleBig.js';
import { MyTriangleSmall } from './MyTriangleSmall.js';

/**
 * MyFire - Creates an animated fire effect using triangular flames
 */
export class MyFire extends CGFobject {
    constructor(scene, params = {}) {
        super(scene);
        
        // Default fire parameters
        const defaults = {
            fireRadius: 1.0,                  // Radius of the fire area
            flameHeight: 2.0,                 // Maximum height of flames
            numFlames: 8,                     // Number of flame triangles
            intensity: 1.0,                   // Fire intensity
            position: { x: 0, y: 0, z: 0 }    // Fire position
        };
        
        // Merge provided parameters with defaults
        this.params = { ...defaults, ...params };
        
        // Animation properties
        this.time = 0;
        this.animationSpeed = 2.0; // Speed of flame animation
        this.flickerStrength = 0.3; // How much flames flicker
        
        // Flame data arrays
        this.flames = [];
        this.flameTypes = []; // Track which triangle type each flame uses
        this.flamePositions = [];
        this.flameRotations = [];
        this.flameSizes = [];
        this.flameAnimationOffsets = []; // Different timing for each flame
        
        this.initializeFlames();
        this.initializeMaterials();
        this.initializeShaders();
    }
    
    initializeFlames() {
        for (let i = 0; i < this.params.numFlames; i++) {
            // Randomly choose triangle type based on probability
            const rand = Math.random();
            let triangleType;
            
            if (rand < 0.4) {
                // 40% - Use MyTriangleBig for main flames
                triangleType = 'big';
                this.flames.push(new MyTriangleBig(this.scene));
            } else if (rand < 0.7) {
                // 30% - Use MyTriangle for medium flames
                triangleType = 'medium';
                this.flames.push(new MyTriangle(this.scene));
            } else {
                // 30% - Use MyTriangleSmall for small flames
                triangleType = 'small';
                this.flames.push(new MyTriangleSmall(this.scene));
            }
            
            this.flameTypes.push(triangleType);
            
            // Position flames in a circle with random offset
            const angle = (i / this.params.numFlames) * 2 * Math.PI + (Math.random() - 0.5) * 0.5;
            const radius = Math.random() * this.params.fireRadius;
            
            this.flamePositions.push({
                x: Math.cos(angle) * radius,
                y: 0,
                z: Math.sin(angle) * radius
            });
            
            // Random rotation around Y axis for natural look
            this.flameRotations.push(Math.random() * 360);
            
            // Size varies based on triangle type
            let sizeMultiplier;
            if (triangleType === 'big') {
                sizeMultiplier = 0.8 + Math.random() * 0.4; 
            } else if (triangleType === 'medium') {
                sizeMultiplier = 0.5 + Math.random() * 0.5; 
            } else { // small
                sizeMultiplier = 0.3 + Math.random() * 0.4; 
            }
            
            this.flameSizes.push({
                width: 0.3 + Math.random() * 0.4,  // Base width variation
                height: sizeMultiplier  // Height based on triangle type
            });
            
            // Random animation timing offset
            this.flameAnimationOffsets.push(Math.random() * Math.PI * 2);
        }
    }
    
    initializeMaterials() {
        // Base fire material (orange-red)
        this.baseFlameMaterial = new CGFappearance(this.scene);
        this.baseFlameMaterial.setAmbient(0.8, 0.3, 0.1, 1.0);
        this.baseFlameMaterial.setDiffuse(1.0, 0.4, 0.1, 0.8);
        this.baseFlameMaterial.setSpecular(1.0, 0.8, 0.2, 1.0);
        this.baseFlameMaterial.setShininess(30);
        this.baseFlameMaterial.setEmission(0.6, 0.2, 0.05, 1.0); // Glowing effect
        
        // Hot flame material (yellow-orange)
        this.hotFlameMaterial = new CGFappearance(this.scene);
        this.hotFlameMaterial.setAmbient(1.0, 0.6, 0.2, 1.0);
        this.hotFlameMaterial.setDiffuse(1.0, 0.8, 0.3, 0.9);
        this.hotFlameMaterial.setSpecular(1.0, 1.0, 0.5, 1.0);
        this.hotFlameMaterial.setShininess(50);
        this.hotFlameMaterial.setEmission(0.8, 0.5, 0.1, 1.0); // Stronger glow
        
        // Cool flame material (red-orange)
        this.coolFlameMaterial = new CGFappearance(this.scene);
        this.coolFlameMaterial.setAmbient(0.6, 0.2, 0.1, 1.0);
        this.coolFlameMaterial.setDiffuse(0.8, 0.3, 0.1, 0.7);
        this.coolFlameMaterial.setSpecular(0.8, 0.4, 0.1, 1.0);
        this.coolFlameMaterial.setShininess(20);
        this.coolFlameMaterial.setEmission(0.4, 0.1, 0.05, 1.0); // Subtle glow
        
        // Smoke/ash material (dark gray)
        this.smokeMaterial = new CGFappearance(this.scene);
        this.smokeMaterial.setAmbient(0.2, 0.2, 0.2, 0.5);
        this.smokeMaterial.setDiffuse(0.3, 0.3, 0.3, 0.6);
        this.smokeMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.smokeMaterial.setShininess(5);
        this.smokeMaterial.setEmission(0.1, 0.1, 0.1, 1.0);
    }
    
    initializeShaders() {
        try {
            // Initialize flame shader
            this.flameShader = new CGFshader(this.scene.gl, "shaders/flame.vert", "shaders/flame.frag");
            this.flameShader.setUniformsValues({
                timeFactor: 0.0,
                flameIntensity: 1.0,
                randomOffset: 0.0
            });
            this.shadersEnabled = true;
        } catch (error) {
            console.warn("Failed to load flame shaders:", error);
            this.shadersEnabled = false;
        }
    }
    
    display() {
        // Update animation time
        this.time += 0.016;
        
        // Enable transparency blending for fire effects
        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        
        // Use flame shader for animated flames if available
        if (this.shadersEnabled && this.flameShader) {
            this.scene.setActiveShader(this.flameShader);
            
            // Update shader uniforms
            this.flameShader.setUniformsValues({
                timeFactor: this.time * this.animationSpeed,
                flameIntensity: this.params.intensity
            });
        }
        
        // Render each flame with shader animation
        for (let i = 0; i < this.flames.length; i++) {
            this.scene.pushMatrix();
            
            // Position the flame
            const pos = this.flamePositions[i];
            this.scene.translate(pos.x, pos.y, pos.z);
            
            // Animate rotation for flickering effect
            const animatedRotation = this.flameRotations[i] + 
                Math.sin(this.time * this.animationSpeed + this.flameAnimationOffsets[i]) * 15;
            this.scene.rotate(animatedRotation * Math.PI / 180, 0, 1, 0);
            
            // Scale flame with animated flickering
            const size = this.flameSizes[i];
            const flickerFactor = 1.0 + Math.sin(this.time * this.animationSpeed * 1.5 + this.flameAnimationOffsets[i]) * this.flickerStrength;
            const heightMultiplier = this.params.flameHeight * size.height * this.params.intensity * flickerFactor;
            
            // Animate width as well for more realistic effect
            const widthFlicker = 1.0 + Math.cos(this.time * this.animationSpeed * 2 + this.flameAnimationOffsets[i]) * (this.flickerStrength * 0.5);
            this.scene.scale(size.width * widthFlicker, heightMultiplier, size.width * widthFlicker);
            
            // Set random offset for this flame to create variation
            if (this.shadersEnabled && this.flameShader) {
                this.flameShader.setUniformsValues({
                    randomOffset: this.flameAnimationOffsets[i]
                });
            }
            
            // Select material based on flame type and animation
            const flameType = this.flameTypes[i];
            const intensityVariation = Math.sin(this.time * this.animationSpeed + this.flameAnimationOffsets[i]) * 0.5 + 0.5;
            
            if (flameType === 'big') {
                // Big flames alternate between hot and very hot
                if (intensityVariation > 0.6) {
                    this.hotFlameMaterial.apply();
                } else {
                    this.baseFlameMaterial.apply();
                }
            } else if (flameType === 'medium') {
                // Medium flames have more color variation
                if (intensityVariation > 0.7) {
                    this.hotFlameMaterial.apply();
                } else if (intensityVariation > 0.3) {
                    this.baseFlameMaterial.apply();
                } else {
                    this.coolFlameMaterial.apply();
                }
            } else { // small flames
                // Small flames are mostly cool
                if (intensityVariation > 0.8) {
                    this.baseFlameMaterial.apply();
                } else {
                    this.coolFlameMaterial.apply();
                }
            }
            
            // Render the flame triangle with shader animation
            this.flames[i].display();
            
            this.scene.popMatrix();
        }
        
        // Reset to default shader before rendering smoke
        if (this.shadersEnabled && this.flameShader) {
            this.scene.setActiveShader(this.scene.defaultShader);
        }
        
        // Add smoke particles above the fire
        this.displaySmoke();
        
        // Disable blending
        this.scene.gl.disable(this.scene.gl.BLEND);
    }
    
    displaySmoke() {
        // Create animated smoke particles above flames
        const numSmokeParticles = 4;
        
        for (let i = 0; i < numSmokeParticles; i++) {
            this.scene.pushMatrix();
            
            // Position smoke above fire with animated movement
            const angle = (i / numSmokeParticles) * 2 * Math.PI;
            const baseRadius = this.params.fireRadius * 0.3;
            const animatedRadius = baseRadius + Math.sin(this.time * 0.8 + i) * 0.2;
            const height = this.params.flameHeight + 0.5 + Math.random() * 1.0;
            
            // Add wind effect to smoke movement
            const windOffset = Math.sin(this.time * 0.5 + i * 0.5) * 0.5;
            
            this.scene.translate(
                Math.cos(angle) * animatedRadius + windOffset,
                height,
                Math.sin(angle) * animatedRadius
            );
            
            // Animate smoke particle size
            const smokeScale = 0.15 + Math.sin(this.time * 1.2 + i) * 0.05;
            this.scene.scale(smokeScale, smokeScale * 1.5, smokeScale);
            
            // Apply smoke material
            this.smokeMaterial.apply();
            
            // Render smoke triangle (smaller, darker)
            this.flames[i % this.flames.length].display();
            
            this.scene.popMatrix();
        }
    }
    
    /**
     * Updates fire animation
     * @param {number} deltaTime - Time elapsed in milliseconds
     */
    update(deltaTime) {
        this.time += deltaTime * 0.001; // Convert ms to seconds
    }
    
    /**
     * Updates fire intensity
     * @param {number} intensity - Fire intensity (0.0 to 2.0)
     */
    setIntensity(intensity) {
        this.params.intensity = Math.max(0.0, Math.min(2.0, intensity));
    }
    
    /**
     * Updates fire position
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate  
     * @param {number} z - Z coordinate
     */
    setPosition(x, y, z) {
        this.params.position = { x, y, z };
    }
}