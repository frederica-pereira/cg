import { CGFappearance, CGFobject, CGFtexture } from '../../lib/CGF.js';
import { MyWindow } from './MyWindow.js';
import { MyUnitCube } from './MyUnitCube.js';

export class MyBuilding extends CGFobject {
    constructor(scene, params) {
        super(scene);
        this.scene = scene;

        this.totalWidth = params.totalWidth || 30;
        this.sideFloors = params.sideFloors || 3;
        this.windowsPerFloor = params.windowsPerFloor || 3;
        this.windowTexture = params.windowTexture;
        this.buildingColor = [0.9, 0.9, 0.9];

        this.centerModuleWidth = this.totalWidth * 0.4;
        this.sideModuleWidth = this.totalWidth * 0.3;
        this.moduleDepth = this.centerModuleWidth * 0.75;
        this.floorHeight = this.centerModuleWidth * 0.25;

        this.centerFloors = this.sideFloors + 1;

        this.cube = new MyUnitCube(scene);
        this.window = new MyWindow(scene, this.windowTexture);

        this.buildingMaterial = new CGFappearance(scene);
        this.buildingMaterial.setAmbient(0.6, 0.6, 0.6, 1);
        this.buildingMaterial.setDiffuse(0.6, 0.6, 0.6, 1);
        this.buildingMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.buildingMaterial.setShininess(10);

        this.heliportMaterial = new CGFappearance(scene);
        this.heliportMaterial.setAmbient(0.7, 0.7, 0.7, 1);
        this.heliportMaterial.setDiffuse(0.7, 0.7, 0.7, 1);
        this.heliportMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        this.heliportMaterial.setShininess(10);

        this.initBuffers();
    }

    drawModule(width, height, depth, floors, isCenter) {
        this.scene.pushMatrix();
        this.buildingMaterial.apply();

        this.scene.pushMatrix();
        this.scene.translate(0, height/2, depth/2);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, height/2, -depth/2);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(-width/2, height/2, 0);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(depth, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(width/2, height/2, 0);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(depth, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, height, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.scale(width, depth, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        const totalSpacing = width / (this.windowsPerFloor + 1);
        const windowHeight = this.floorHeight * 0.6;
        const wallThickness = 0.1;
        const windowZ = depth / 2 + wallThickness / 2 + 0.01;

        for (let floor = 0; floor < floors; floor++) {
            if (isCenter && floor === 0) continue;

            const floorY = floor * this.floorHeight + this.floorHeight / 2;
            const spacingFactor = 1.4;
            const offset = (this.windowsPerFloor - 1) / 2;

            for (let w = 0; w < this.windowsPerFloor; w++) {
                const windowX = (w - offset) * totalSpacing * spacingFactor;
                this.scene.pushMatrix();
                this.scene.translate(windowX, floorY, windowZ);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        this.scene.popMatrix();
    }

    drawHeliport() {
        const size = this.centerModuleWidth * 0.8;
        const height = 0.1;
        this.heliportMaterial.apply();

        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0);
        this.scene.scale(size, height, size);
        this.cube.display();
        this.scene.popMatrix();

        const circleSize = size * 0.8;
        this.scene.pushMatrix();
        this.scene.translate(0, height, 0);
        this.scene.scale(circleSize, 0.01, circleSize);
        const redMaterial = new CGFappearance(this.scene);
        redMaterial.setAmbient(0.8, 0.1, 0.1, 1);
        redMaterial.setDiffuse(0.8, 0.1, 0.1, 1);
        redMaterial.apply();
        this.cube.display();
        this.scene.popMatrix();

        const hWidth = size * 0.1;
        const hHeight = size * 0.6;
        this.scene.pushMatrix();
        this.scene.translate(0, height + 0.01, 0);

        this.scene.pushMatrix();
        this.scene.translate(-hHeight/4, 0, 0);
        this.scene.scale(hWidth, 0.01, hHeight);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(hHeight/4, 0, 0);
        this.scene.scale(hWidth, 0.01, hHeight);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0);
        this.scene.scale(hHeight/2, 0.01, hWidth);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
    }

    drawEntranceAndSign() {
        const doorWidth = this.centerModuleWidth * 0.5;
        const doorHeight = this.floorHeight * 0.8;

        const doorTexture = new CGFtexture(this.scene, "textures/door.jpg");
        const doorMaterial = new CGFappearance(this.scene);
        doorMaterial.setTexture(doorTexture);
        doorMaterial.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
        doorMaterial.setAmbient(0.6, 0.6, 0.6, 1);
        doorMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        doorMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        doorMaterial.setShininess(10);

        // Porta
        this.scene.pushMatrix();
        this.scene.translate(0, doorHeight / 2, this.moduleDepth / 2 + 0.01);
        this.scene.scale(doorWidth, doorHeight, 0.1);
        doorMaterial.apply();
        this.cube.display();
        this.scene.popMatrix();

        // Puxador
        const handleHeight = doorHeight * 0.1;
        const handleWidth = doorWidth * 0.05;

        const handleMaterial = new CGFappearance(this.scene);
        handleMaterial.setAmbient(0.2, 0.2, 0.2, 1);
        handleMaterial.setDiffuse(0.3, 0.3, 0.3, 1);
        handleMaterial.setSpecular(0.1, 0.1, 0.1, 1);
        handleMaterial.setShininess(5);

        this.scene.pushMatrix();
        this.scene.translate(doorWidth / 2 - handleWidth * 1.5, doorHeight / 2, this.moduleDepth / 2 + 0.06);
        this.scene.scale(handleWidth, handleHeight, 0.05);
        handleMaterial.apply();
        this.cube.display();
        this.scene.popMatrix();

        // const signTexture = new CGFtexture(this.scene, "textures/bombeiros.jpg");
        // const signMaterial = new CGFappearance(this.scene);
        // signMaterial.setTexture(signTexture);
        // signMaterial.setTextureWrap('CLAMP_TO_EDGE', 'CLAMP_TO_EDGE');
        // signMaterial.setAmbient(1, 1, 1, 1);
        // signMaterial.setDiffuse(1, 1, 1, 1);

        // const signWidth = doorWidth * 1.2;
        // const signHeight = this.floorHeight * 0.3;

        // this.scene.pushMatrix();
        // this.scene.translate(0, doorHeight + signHeight / 2 + 0.05, this.moduleDepth / 2 + 0.011);
        // this.scene.scale(signWidth, signHeight, 0.05);
        // signMaterial.apply();
        // this.cube.display();
        // this.scene.popMatrix();
    }

    display() {
        const centerHeight = this.centerFloors * this.floorHeight;
        const sideHeight = this.sideFloors * this.floorHeight;

        // Módulo central
        this.scene.pushMatrix();
        this.drawModule(this.centerModuleWidth, centerHeight, this.moduleDepth, this.centerFloors, true);
        this.scene.popMatrix();

        // Módulo lateral esquerdo
        this.scene.pushMatrix();
        this.scene.translate(-this.centerModuleWidth / 2 - this.sideModuleWidth / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();

        // Módulo lateral direito
        this.scene.pushMatrix();
        this.scene.translate(this.centerModuleWidth / 2 + this.sideModuleWidth / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();

        // Porta (posicionada em frente ao módulo central)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.02); // ligeiro avanço em Z
        this.drawEntranceAndSign();
        this.scene.popMatrix();
    }

}
