import { CGFscene, CGFcamera, CGFaxis } from "../lib/CGF.js";
import { MyHeli } from "./objects/MyHeli.js";

export class MyTestScene extends CGFscene {
    constructor() {
        super();
    }

    init(application) {
        super.init(application);

        this.initCameras();
        this.initLights();

        // Background color
        this.gl.clearColor(0.8, 0.9, 1.0, 1.0);
        this.gl.clearDepth(100.0);
        this.gl.enable(this.gl.DEPTH_TEST);
        this.gl.enable(this.gl.CULL_FACE);
        this.gl.depthFunc(this.gl.LEQUAL);

        this.enableTextures(true);

        // Initialize objects
        this.axis = new CGFaxis(this, 5);
        
        // Create helicopter positioned on a "heliport" (elevated platform)
        this.helicopter = new MyHeli(this, 0, 5, 0); // x, y, z position
        this.helicopter.startEngine(); // Start with propellers spinning
        // this.helicopter.attachBucket(); // Bucket removed for now
        // this.helicopter.attachBucket(); // Show helicopter with water bucket

        this.setUpdatePeriod(50);
    }

    initLights() {
        this.lights[0].setPosition(15, 15, 15, 1);
        this.lights[0].setDiffuse(1.0, 1.0, 1.0, 1.0);
        this.lights[0].setAmbient(0.5, 0.5, 0.5, 1.0);
        this.lights[0].enable();
        this.lights[0].update();
    }

    initCameras() {
        this.camera = new CGFcamera(
            0.4,
            0.1,
            500,
            vec3.fromValues(8, 6, 8), // Closer view focused on helicopter
            vec3.fromValues(0, 3, 0)
        );
    }

    display() {
        this.gl.viewport(0, 0, this.gl.canvas.width, this.gl.canvas.height);
        this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
        this.updateProjectionMatrix();
        this.loadIdentity();
        this.applyViewMatrix();

        // Display axis for reference
        this.axis.display();
        
        // Display the helicopter
        this.helicopter.display();
    }
    
    update(t) {
        // Update helicopter animation
        this.helicopter.update(t / 1000); // Convert milliseconds to seconds
    }
}
