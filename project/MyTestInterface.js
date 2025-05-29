import {CGFinterface, dat} from '../lib/CGF.js';

/**
* MyTestInterface class, creating a GUI interface.
*/

export class MyTestInterface extends CGFinterface {
    /**
     * @constructor
     */
    constructor() {
        super();
    }

    /**
     * Initializes the interface.
     * @param {CGFapplication} application
     */
    init(application) {
        super.init(application);
        // init GUI. For more information on the methods, check:
        //  http://workshop.chromeexperiments.com/examples/gui

        this.gui = new dat.GUI();

        // add a group of controls (and open/expand by defult)

        this.initKeys();

        return true;
    }

    /**
     * initKeys
     */
    initKeys() {
        this.activeKeys = {};
    }

    processKeyboard(event) {
        // Do nothing - no keyboard controls needed for this test
    }

    processKeyDown(event) {
        // Do nothing - no keyboard controls needed for this test
    }

    processKeyUp(event) {
        // Do nothing - no keyboard controls needed for this test
    }

    isKeyPressed(keyCode) {
        return this.activeKeys[keyCode] || false;
    }
}
