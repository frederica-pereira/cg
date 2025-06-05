import {CGFobject, CGFappearance, CGFtexture, CGFshader} from '../../lib/CGF.js';
import { MyLakeGeometry } from './MyLakeGeometry.js';

export class MyLake extends CGFobject {
    constructor(scene, params = {}) {
        super(scene);
        
        // Default parameters
        const defaults = {
            radius: 8.0,           // Lake radius
            segments: 24,          // Number of segments for circular shape
            irregularity: 0.4,     // How irregular the lake shape is (0-1)
            position: { x: 0, y: 0, z: 0 }, // Lake position
            waterLevel: 0.0        // Y position of water surface
        };
        
        // Merge provided parameters with defaults
        this.params = { ...defaults, ...params };
        
        // Create the irregular circular lake geometry
        this.lakeGeometry = new MyLakeGeometry(
            scene, 
            this.params.radius, 
            this.params.segments, 
            this.params.irregularity
        );
        
        this.initializeWaterMaterial();
        this.initializeWaterShader();
    }
    
    initializeWaterMaterial() {
        // Water material
        this.waterMaterial = new CGFappearance(this.scene);
        this.waterMaterial.setAmbient(0.1, 0.3, 0.5, 1.0);
        this.waterMaterial.setDiffuse(0.2, 0.5, 0.8, 0.8);
        this.waterMaterial.setSpecular(0.5, 0.7, 1.0, 1.0);
        this.waterMaterial.setShininess(100);
        this.waterMaterial.setEmission(0.05, 0.1, 0.2, 1.0); // Slight glow
        
        // Load water textures
        this.waterTexture = new CGFtexture(this.scene, "textures/waterTex.jpg");
        this.waterHeightMap = new CGFtexture(this.scene, "textures/waterMap.jpg");
        
        this.waterMaterial.setTexture(this.waterTexture);
        this.waterMaterial.setTextureWrap('REPEAT', 'REPEAT');
    }
    
    initializeWaterShader() {
        // Load water shader
        this.waterShader = new CGFshader(this.scene.gl, "shaders/water.vert", "shaders/water.frag");
        
        // Set initial shader uniforms
        this.waterShader.setUniformsValues({
            uSampler: 0,
            uSampler2: 1,
            timeFactor: 0,
            scaleFactor: 1.0
        });
    }
    
    display() {
        // Enable blending for water transparency
        this.scene.gl.enable(this.scene.gl.BLEND);
        this.scene.gl.blendFunc(this.scene.gl.SRC_ALPHA, this.scene.gl.ONE_MINUS_SRC_ALPHA);
        
        this.scene.pushMatrix();
        
        // Position the lake
        this.scene.translate(this.params.position.x, this.params.waterLevel, this.params.position.z);
        
        // Set water shader and update time
        this.scene.setActiveShader(this.waterShader);
        
        // Update time factor for animation
        this.waterShader.setUniformsValues({
            timeFactor: this.scene.appStartTime !== undefined ? 
                       (Date.now() - this.scene.appStartTime) / 1000.0 : 0
        });
        
        // Apply water material and textures
        this.waterMaterial.apply();
        
        // Bind height map to texture unit 1
        this.waterHeightMap.bind(1);
        
        // Display the lake plane
        this.lakeGeometry.display();
        
        // Reset to default shader
        this.scene.setActiveShader(this.scene.defaultShader);
        
        this.scene.popMatrix();
        
        // Disable blending
        this.scene.gl.disable(this.scene.gl.BLEND);
    }
    
    // Method to update lake parameters
    setPosition(x, y, z) {
        this.params.position = { x, y, z };
    }
    
    setRadius(radius) {
        this.params.radius = radius;
        // Recreate geometry with new radius
        this.lakeGeometry = new MyLakeGeometry(
            this.scene, 
            this.params.radius, 
            this.params.segments, 
            this.params.irregularity
        );
    }
    
    setIrregularity(irregularity) {
        this.params.irregularity = irregularity;
        // Recreate geometry with new irregularity
        this.lakeGeometry = new MyLakeGeometry(
            this.scene, 
            this.params.radius, 
            this.params.segments, 
            this.params.irregularity
        );
    }
    
    setWaterLevel(level) {
        this.params.waterLevel = level;
    }
}
