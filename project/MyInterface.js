import { CGFinterface, dat } from '../lib/CGF.js';

/**
* MyInterface
* @constructor
*/
export class MyInterface extends CGFinterface {
    constructor() {
        super();
    }

    init(application) {
        // call CGFinterface init
        super.init(application);

        // init GUI. For more information on the methods, check:
        // https://github.com/dataarts/dat.gui/blob/master/API.md
        this.gui = new dat.GUI();

       

        // Helicopter controls folder
        const helicopterFolder = this.gui.addFolder('Helicopter Controls');
        
        // Speed factor slider
        helicopterFolder.add(this.scene, 'speedFactor', 0.1, 3.0).name('Speed Factor');
        helicopterFolder.open();
        
        // Add helicopter controls information
        const controlsInfo = {
            'Camera Control': 'Mouse Only',
            'Heli Forward/Back': 'W / S',
            'Heli Turn Left/Right': 'A / D', 
            'Heli Takeoff': 'P',
            'Heli Land': 'L',
            'Heli Reset': 'R',
            'Drop Water (Extinguish Fire)': 'O' // <-- Adiciona esta linha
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
        // create reference from the scene to the GUI
        this.scene.gui = this;

        // disable the processKeyboard function
        this.processKeyboard = function () { };

        // create a named array to store which keys are being pressed
        this.activeKeys = {};

        // Adicionar listeners para eventos de teclado
        window.addEventListener('keydown', (event) => this.processKeyDown(event));
        window.addEventListener('keyup', (event) => this.processKeyUp(event));
    }
    
    processKeyDown(event) {
        // called when a key is pressed down
        // mark it as active in the array
        this.activeKeys[event.code] = true;
    };

    processKeyUp(event) {
        // called when a key is released, mark it as inactive in the array
        this.activeKeys[event.code] = false;
    };

    isKeyPressed(keyCode) {
        // returns true if a key is marked as pressed, false otherwise
        return this.activeKeys[keyCode] || false;
    }
}