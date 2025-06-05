import { CGFscene, CGFcamera, CGFaxis, CGFtexture, CGFappearance } from "../lib/CGF.js";
import { MyPlane } from "./MyPlane.js";
import { MySphere } from "./objects/MySphere.js";
import { MyPanorama } from "./objects/MyPanorama.js";
import { MyBuilding } from "./objects/MyBuilding.js";
import { MyUnitCube } from "./objects/MyUnitCube.js";
import { MyCircle } from "./objects/MyCircle.js";
import { MyForest } from "./objects/MyForest.js";
import { MyTree } from "./objects/MyTree.js";
import { MyCone } from "./objects/MyCone.js";
import { MyPyramid } from "./objects/MyPyramid.js";
import { MyHeli } from "./objects/MyHeli.js";
import { MyCylinder } from "./objects/MyCylinder.js";
import { MyParallelepiped } from "./objects/MyParallelepiped.js";
import { MyLake } from "./objects/MyLake.js";
import { MyFire } from "./objects/MyFire.js";

/**
 * MyScene - Complete integration: 360º Panorama + Fire Station + Helicopter
 */
export class MyScene extends CGFscene {
  constructor() {
    super();
    this.F12 = false;
    this.speedFactor = 1.0;
    this.lastUpdateTime = 0; // For delta time calculation
  }
  
  init(application) {
    super.init(application);

    this.initCameras();
    this.initLights();

    // Dark background since we have panorama
    this.gl.clearColor(0.0, 0.0, 0.0, 1.0);

    this.gl.clearDepth(100.0);
    this.gl.enable(this.gl.DEPTH_TEST);
    this.gl.enable(this.gl.CULL_FACE);
    this.gl.depthFunc(this.gl.LEQUAL);

    this.enableTextures(true);

    // Initialize objects
    this.axis = new CGFaxis(this, 10);
    
    // Load textures
    this.panoramaTexture = new CGFtexture(this, "textures/panorama.jpg");
    this.windowTexture = new CGFtexture(this, "textures/window.jpg");
    this.signTexture = new CGFtexture(this, "textures/bombeiros.jpg");
    
    // Create 360º panorama background
    this.panorama = new MyPanorama(this, this.panoramaTexture);
    
    // Create "infinite" scene plane (grass ground)
    this.plane = new MyPlane(this, 50, 0, 50, 0, 50);   // 50 divisions, texture repeated 50x50
    
    // Plane material (grass) - use green color if no texture
    this.planeMaterial = new CGFappearance(this);
    this.planeMaterial.setAmbient(0.2, 0.4, 0.1, 1);    // Dark green
    this.planeMaterial.setDiffuse(0.3, 0.6, 0.2, 1);    // Medium green
    this.planeMaterial.setSpecular(0.05, 0.1, 0.05, 1); // Low shine
    this.planeMaterial.setShininess(5);
    this.planeMaterial.setTextureWrap('REPEAT', 'REPEAT');
    
    // Try to load grass texture (if it exists)
    try {
      this.grassTexture = new CGFtexture(this, "textures/grass.jpg");
      this.planeMaterial.setTexture(this.grassTexture);
    } catch (e) {
      // If grass.jpg doesn't exist, use green color only
      console.log("Grass texture not found, using green color");
    }
    
    // Create fire station building with smaller windows
    this.building = new MyBuilding(this, {
      totalWidth: 20,           // Increased for proportional windows
      sideFloors: 3,            // 3 floors in side modules
      windowsPerFloor: 2,       // 2 windows per floor 
      windowTexture: this.windowTexture,
      signTexture: this.signTexture
    });

    // Create helicopter at correct position
    this.helicopter = new MyHeli(this, -18.7, 11.5, -17.5);

    // Create massive and dense forest for natural appearance
    this.forests = [];
    // Optimized forest grid for better performance
    const forestConfigs = [
      // Large and dense forests
      { rows: 10, cols: 15, width: 25, depth: 20 },
      { rows: 8, cols: 12, width: 20, depth: 25 },
      { rows: 12, cols: 10, width: 22, depth: 18 },
      
      // Medium forests strategically positioned
      { rows: 6, cols: 8, width: 15, depth: 12 },
      { rows: 7, cols: 7, width: 12, depth: 15 },
      { rows: 5, cols: 9, width: 18, depth: 10 },
      
      // Only a few small forests for details near building
      { rows: 4, cols: 6, width: 8, depth: 8 },
      { rows: 5, cols: 5, width: 7, depth: 9 }
    ];
    
    // Create all forests
    for (let config of forestConfigs) {
      this.forests.push(new MyForest(this, config.rows, config.cols, config.width, config.depth));
    }

    // Create lake
    this.lake = new MyLake(this, {
      radius: 12,
      segments: 28,
      irregularity: 0.15,
      position: { x: 30, y: 0, z: 35 }, 
      waterLevel: 0.1 
    });

    // Create forest fire sources
    this.fires = [];

    // Large fire
    this.fires.push(new MyFire(this, {
      fireRadius: 4.5,      // Very wide
      flameHeight: 2.2,     // Taller flames
      numFlames: 25,        // Many flames
      intensity: 1.8
    }));

    this.setUpdatePeriod(50);
  }
  
  initLights() {
    // Main light - more intense to illuminate building
    this.lights[0].setPosition(20, 15, 10, 1);
    this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
    this.lights[0].setAmbient(0.4, 0.4, 0.4, 1.0);
    this.lights[0].setSpecular(0.2, 0.2, 0.2, 1.0);
    this.lights[0].enable();
    this.lights[0].update();
    
    // Second light for better building illumination
    this.lights[1].setPosition(-15, 12, 8, 1);
    this.lights[1].setDiffuse(0.8, 0.8, 0.8, 1.0);
    this.lights[1].setAmbient(0.3, 0.3, 0.3, 1.0);
    this.lights[1].enable();
    this.lights[1].update();
  }
  
  initCameras() {
    // Camera positioned for good view of helicopter on heliport
    this.camera = new CGFcamera(
      0.8,  // Reduced field of view for better focus
      0.1,  // Near plane
      1000, // Far plane
      vec3.fromValues(-25, 20, -25), // Diagonal position to helicopter for good view
      vec3.fromValues(-15, 12.2, -15) // Target exactly at helicopter position
    );
  }

  /**
   * Checks keyboard input and controls helicopter
   */
  checkKeys() {
    if (!this.gui) return;

    let accelerating = false;

    if (this.helicopter) {
        // Accelerate/Brake (W/S)
        if (this.gui.isKeyPressed("KeyW")) {
            this.helicopter.accelerate(1);
            accelerating = true;
        }
        if (this.gui.isKeyPressed("KeyS")) {
            this.helicopter.accelerate(-1);
            accelerating = true;
        }

        // If not accelerating, apply automatic braking
        if (!accelerating) {
            // Gradually reduce speed to zero (brakes in both directions)
            if (this.helicopter.speed !== 0) {
                const sign = Math.sign(this.helicopter.speed);
                this.helicopter.speed -= sign * this.helicopter.acceleration * 0.5 * this.helicopter.speedFactor;
                // If passed zero, stop completely
                if (sign !== Math.sign(this.helicopter.speed)) this.helicopter.speed = 0;
                // Update velocity vector
                this.helicopter.velocity.x = Math.sin(this.helicopter.orientation) * this.helicopter.speed;
                this.helicopter.velocity.z = Math.cos(this.helicopter.orientation) * this.helicopter.speed;
            }
        }

        // Turn (A/D)
        if (this.gui.isKeyPressed("KeyA")) this.helicopter.turn(1);
        if (this.gui.isKeyPressed("KeyD")) this.helicopter.turn(-1);

        // "Press to run" for P/L/R keys
        if (!this.prevKeys) this.prevKeys = {};
        if (this.gui.isKeyPressed("KeyP") && !this.prevKeys["KeyP"]) {
            if (this.helicopter.state === "landed") this.helicopter.takeoff();
        }
        if (this.gui.isKeyPressed("KeyL") && !this.prevKeys["KeyL"]) {
            if (this.helicopter && this.isOverLake() && this.helicopter.state === "flying" && this.helicopter.speed === 0) {
                this.helicopter.startCollectingWater();
            } else {
                this.helicopter.land();
            }
        }
        if (this.gui.isKeyPressed("KeyR") && !this.prevKeys["KeyR"]) {
            this.helicopter.reset();
        }

        // Take off with water (P)
        if (this.gui.isKeyPressed("KeyP") && !this.prevKeys["KeyP"]) {
            if (this.helicopter && this.helicopter.state === "waterCollected") {
                this.helicopter.state = "takeoff";
                this.helicopter.bucketDeployed = false;
            }
        }

        // Drop water (O) - helicopter over fire
        if (this.gui.isKeyPressed("KeyO") && !this.prevKeys["KeyO"]) {
            if (this.helicopter && this.helicopter.hasWater && this.isOverFire()) {
                this.helicopter.releaseWater();
                // Extinguish all fires
                for (let fire of this.fires) {
                    fire.setIntensity(0); // Extinguish fire
                }
            }
        }

        this.helicopter.setSpeedFactor(this.speedFactor);

        // Update previous key states
        this.prevKeys["KeyP"] = this.gui.isKeyPressed("KeyP");
        this.prevKeys["KeyL"] = this.gui.isKeyPressed("KeyL");
        this.prevKeys["KeyO"] = this.gui.isKeyPressed("KeyO");
        this.prevKeys["KeyR"] = this.gui.isKeyPressed("KeyR");
    }
  }

  update(t) {
    this.checkKeys();

    // Calculate deltaTime correctly
    let deltaTime = 0.05; // Default value (50ms)
    if (this.lastUpdateTime > 0) {
      deltaTime = (t - this.lastUpdateTime) / 1000;
      deltaTime = Math.min(deltaTime, 0.1);
    }
    this.lastUpdateTime = t;

    // Update helicopter
    if (this.helicopter) {
      this.helicopter.update(deltaTime);

      // LOG: Show in console if bucket is full and helicopter state
      if (this.helicopter.state === "waterCollected") {
        console.log("MyScene: Bucket full of water?", this.helicopter.hasWater);
      }
    }

    console.log(this.isOverLake());
    console.log(this.isOverFire());
  }

  setDefaultAppearance() {
    this.setAmbient(0.2, 0.4, 0.8, 1.0);
    this.setDiffuse(0.6, 0.6, 0.6, 1.0);
    this.setSpecular(0.2, 0.2, 0.2, 1.0);
    this.setShininess(10.0);
  }
  
  display() {
    this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);

    this.updateProjectionMatrix();
    this.loadIdentity();
    this.applyViewMatrix();

    // ========== LAYERED RENDERING ==========
    
    // 1. PANORAMA (BACKGROUND) - Disable culling
    this.gl.disable(this.gl.CULL_FACE);
    this.panorama.display();
    this.gl.enable(this.gl.CULL_FACE);

    // 2. SCENE OBJECTS - With normal lighting
    this.pushMatrix();
    
    // Reference axes (optional)
    // this.axis.display();
    
    // "Infinite" scene plane (grass ground)
    this.pushMatrix();
    this.planeMaterial.apply();
    this.rotate(-Math.PI / 2, 1, 0, 0); // Rotate to horizontal
    this.scale(200, 200, 1); // Scale to appear infinite (200x200 units)
    this.plane.display();
    this.popMatrix();
    
    // Fire station building positioned at plane corner
    this.pushMatrix();
    this.translate(-15, 0, -15); // Position at plane "corner"
    this.building.display();
    this.popMatrix();
    
    // Helicopter on heliport (corrected positioning)
    if (this.helicopter) {
        this.pushMatrix();
        
        // Always scale helicopter
        this.scale(0.4, 0.4, 0.4);

        // Apply helicopter's real position
        this.translate(
            this.helicopter.position.x,
            this.helicopter.position.y,
            this.helicopter.position.z
        );
        
        this.helicopter.display();
        this.popMatrix();
    }
    
    // Massive forest spread across terrain 
    // Building is at (-15, 0, -15) with width 20, so occupies x=-25 to x=-5 and z=-25 to z=-5
    const forestPositions = [
      // Right side (x > 0) - safe area
      { x: 15, z: 10 },   { x: 25, z: 5 },    { x: 20, z: -10 },
      { x: 30, z: 15 },   { x: 35, z: -5 },   { x: 28, z: -20 },
      { x: 40, z: 10 },   { x: 45, z: -15 },  { x: 50, z: 0 },
      
      // Upper part (z > 0) - safe area
      { x: 5, z: 20 },    { x: -5, z: 25 },   { x: 0, z: 30 },
      { x: 10, z: 35 },   { x: -10, z: 40 },  { x: 15, z: 45 },
      
      // Distant left side (x < -30) - safe area
      { x: -35, z: 5 },   { x: -40, z: -10 }, { x: -45, z: 15 },
      { x: -50, z: 0 },   { x: -38, z: 20 },  { x: -42, z: -20 },
      
      // Distant lower part (z < -30) - safe area
      { x: 5, z: -35 },   { x: -5, z: -40 },  { x: 15, z: -45 },
      { x: 25, z: -38 },  { x: 35, z: -42 },  { x: 0, z: -50 },
      
      // Distant corners - safe area
      { x: 30, z: 30 },   { x: -30, z: 30 },  { x: 30, z: -35 },
      { x: -35, z: -35 }, { x: 45, z: 25 },   { x: -45, z: 25 },
      { x: 40, z: -30 },  { x: -40, z: -30 }
    ];
    
    // Render all forests at safe positions
    for (let i = 0; i < this.forests.length && i < forestPositions.length; i++) {
      this.pushMatrix();
      this.translate(forestPositions[i].x, 0, forestPositions[i].z);
      this.forests[i].display();
      this.popMatrix();
    }

    // Render lake with water animation
    if (this.lake) {
      this.lake.display();
    }

    // Render forest fire sources
    const firePositions = [
      // Fires in right side forests (x > 0)
      { x: 17, z: 12 },   
      { x: 23, z: 7 },    
      { x: 32, z: 17 },   
      { x: 37, z: -3 },  
      
      // Fires in upper forests (z > 0)
      { x: 3, z: 22 },    
      { x: -7, z: 27 },  
      
      // Fires in left distant forests (x < -30)
      { x: -35, z: 5 },   
      { x: -39, z: 4 },  
      
      // Fires in lower distant forests (z < -30)
      { x: 30, z: -27 }, 
      { x: 27, z: -20 } 
    ];

    for (let i = 0; i < this.fires.length && i < firePositions.length; i++) {
      this.pushMatrix();
      this.translate(firePositions[i].x, 0, firePositions[i].z);
      this.fires[i].display();
      this.popMatrix();
    }

    this.popMatrix();
  }
  
  /**
   * Checks if helicopter is over the lake
   * @returns {boolean} True if helicopter is over lake
   */
  isOverLake() {
    if (!this.lake || !this.helicopter) return false;
    const lakePos = this.lake.params.position;
    const dx = this.helicopter.position.x - lakePos.x;
    const dz = this.helicopter.position.z - lakePos.z;
    const dist = Math.sqrt(dx*dx + dz*dz);
    return dist < this.lake.params.radius;
  }

  /**
   * Checks if helicopter is over a fire area
   * @returns {boolean} True if helicopter is over fire
   */
  isOverFire() {
    // Check if helicopter is over any forest
    if (!this.forests || !this.helicopter) return false;
    for (let forest of this.forests) {
        // Assuming each forest has a center position and approximate radius
        // Adjust these values according to your MyForest implementation
        const forestPos = forest.position || { x: 0, z: 0 }; // Adjust if necessary
        const forestRadius = forest.radius || 10; // Adjust if necessary
        const dx = this.helicopter.position.x - forestPos.x;
        const dz = this.helicopter.position.z - forestPos.z;
        const dist = Math.sqrt(dx*dx + dz*dz);
        if (dist < forestRadius + 2) { // Tolerance
            return true;
        }
    }
    return false;
  }
}