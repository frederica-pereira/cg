
import {CGFapplication} from '../lib/CGF.js';
import { MyTestScene } from './MyTestScene.js';
import { MyTestInterface } from './MyTestInterface.js';

function main()
{
    var app = new CGFapplication(document.body);
    var myScene = new MyTestScene();
    var myInterface = new MyTestInterface();

    app.init();

    app.setScene(myScene);
    app.setInterface(myInterface);

    myInterface.setActiveCamera(myScene.camera);

    app.run();
}

main();