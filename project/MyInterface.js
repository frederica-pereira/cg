import { CGFinterface, dat } from '../lib/CGF.js';

/**
 * MyInterface - GUI interface and keyboard controls for the application
 */
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // Call CGFinterface init
        super.init(application);

        // Initialize GUI. For more information on methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

        // Helicopter controls folder
        const helicopterFolder = this.gui.addFolder('Helicopter Controls');

        // Speed factor slider
        helicopterFolder.add(this.scene, 'speedFactor', 0.1, 3.0).name('Speed Factor');
        helicopterFolder.open();

        // Add helicopter controls information display
        const controlsInfo = {
            'Camera Control': 'Mouse Only',
            'Heli Forward/Back': 'W / S',
            'Heli Turn Left/Right': 'A / D',
            'Heli Takeoff': 'P',
            'Heli Land': 'L',
            'Heli Reset': 'R',
            'Drop Water (Extinguish Fire)': 'O'
        };

        const controlsFolder = this.gui.addFolder('Controls Help');
        for (let [action, keys] of Object.entries(controlsInfo)) {
            const controller = { info: keys };
            controlsFolder.add(controller, 'info').name(action).listen();
        }

        this.initKeys();
        return true;
    }

    initKeys() {
        // Create reference from scene to GUI
        this.scene.gui = this;

        // Disable the default processKeyboard function
        this.processKeyboard = function () { };

        // Create named array to store pressed keys
        this.activeKeys = {};

        // Add keyboard event listeners
        window.addEventListener('keydown', (event) => this.processKeyDown(event));
        window.addEventListener('keyup', (event) => this.processKeyUp(event));
    }

    processKeyDown(event) {
        // Called when a key is pressed down
        // Mark it as active in the array
        this.activeKeys[event.code] = true;
    }

    processKeyUp(event) {
        // Called when a key is released
        // Mark it as inactive in the array
        this.activeKeys[event.code] = false;
    }

    isKeyPressed(keyCode) {
        // Returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }
}