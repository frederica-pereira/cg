import { CGFappearance, CGFobject, CGFtexture } from '../../lib/CGF.js';
import { MyWindow } from './MyWindow.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyCircle } from './MyCircle.js';
import { MyDoor } from './MyDoor.js';

/**
 * MyBuilding - Fire station building representation
 */
export class MyBuilding extends CGFobject {
    constructor(scene, params) {
        super(scene);
        this.scene = scene;

        // Building parameters
        this.totalWidth = params.totalWidth || 30;
        this.sideFloors = params.sideFloors || 3;
        this.windowsPerFloor = params.windowsPerFloor || 3;
        this.windowTexture = params.windowTexture;
        this.signTexture = params.signTexture; // Sign texture
        this.buildingColor = [0.9, 0.9, 0.9];

        // Calculate module dimensions - squarer depth
        this.centerModuleWidth = this.totalWidth * 0.4;
        this.sideModuleWidth = this.totalWidth * 0.3;
        this.moduleDepth = this.centerModuleWidth * 0.6; // Square proportions
        this.floorHeight = this.centerModuleWidth * 0.25;
        this.centerFloors = this.sideFloors + 1;

        // Base objects
        this.cube = new MyUnitCube(scene);
        this.window = new MyWindow(scene, this.windowTexture);
        this.door = new MyDoor(scene, this.windowTexture); // Same texture as windows
        this.circle = new MyCircle(scene, 50);

        // Materials setup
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

        this.redMaterial = new CGFappearance(scene);
        this.redMaterial.setAmbient(0.8, 0.1, 0.1, 1);
        this.redMaterial.setDiffuse(0.8, 0.1, 0.1, 1);

        // Sign material with texture
        this.signMaterial = new CGFappearance(scene);
        this.signMaterial.setAmbient(0.8, 0.8, 0.8, 1);
        this.signMaterial.setDiffuse(0.9, 0.9, 0.9, 1);
        this.signMaterial.setSpecular(0.2, 0.2, 0.2, 1);
        this.signMaterial.setShininess(20);
        if (this.signTexture) {
            this.signMaterial.setTexture(this.signTexture);
        }

        this.initBuffers();
    }

    drawModule(width, height, depth, floors, isCenter) {
        this.scene.pushMatrix();
        this.buildingMaterial.apply();

        // Use specific depth - larger for center module
        const moduleDepth = isCenter ? this.moduleDepth * 1.5 : this.moduleDepth;
        
        // Adjust position for center module to align back wall
        const offsetZ = isCenter ? (moduleDepth - this.moduleDepth) / 2 : 0;

        // Front wall
        this.scene.pushMatrix();
        this.scene.translate(0, height / 2, moduleDepth / 2 + offsetZ);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Back wall
        this.scene.pushMatrix();
        this.scene.translate(0, height / 2, -this.moduleDepth / 2);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Left wall
        this.scene.pushMatrix();
        this.scene.translate(-width / 2, height / 2, offsetZ);
        this.scene.scale(0.1, height, moduleDepth);
        this.cube.display();
        this.scene.popMatrix();

        // Right wall
        this.scene.pushMatrix();
        this.scene.translate(width / 2, height / 2, offsetZ);
        this.scene.scale(0.1, height, moduleDepth);
        this.cube.display();
        this.scene.popMatrix();

        // Roof
        this.scene.pushMatrix();
        this.scene.translate(0, height + 0.05, offsetZ);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.scale(width, moduleDepth, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Windows
        const spacing = width / (this.windowsPerFloor + 1);
        const z = moduleDepth / 2 + 0.06 + offsetZ;
        for (let floor = 0; floor < floors; floor++) {
            if (isCenter && floor === 0) continue; // Skip ground floor for center module
            const y = floor * this.floorHeight + this.floorHeight / 2;
            for (let w = 0; w < this.windowsPerFloor; w++) {
                const x = (w - (this.windowsPerFloor - 1) / 2) * spacing * 1.4;
                this.scene.pushMatrix();
                this.scene.translate(x, y, z);
                this.window.display();
                this.scene.popMatrix();
            }
        }

        this.scene.popMatrix();
    }

    drawHeliport() {
        const size = this.centerModuleWidth * 0.6;
        const hSize = size * 0.4;
        // Thin circles
        const outerRadius = size * 0.45; // Red circle
        const innerRadius = size * 0.35; // Gray circle

        this.scene.pushMatrix();
        this.scene.translate(0, 0.2, 0); // Above roof

        // Large red circle (ring base)
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(outerRadius, outerRadius, 1);
        this.redMaterial.apply();
        this.circle.display();
        this.scene.popMatrix();

        // Larger gray circle on top
        this.scene.pushMatrix();
        this.scene.translate(0, 0.01, 0); // Slightly above red circle
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(innerRadius, innerRadius, 1);
        this.buildingMaterial.apply(); // Building gray material
        this.circle.display();
        this.scene.popMatrix();

        // Red H letter in center (same thickness as ring)
        const ringThickness = (outerRadius - innerRadius); // Red ring thickness
        this.scene.pushMatrix();
        this.scene.translate(0, 0.02, 0);
        this.redMaterial.apply();

        // H left side
        this.scene.pushMatrix();
        this.scene.translate(-hSize / 5, 0, 0);
        this.scene.scale(ringThickness, 0.05, hSize * 0.7);
        this.cube.display();
        this.scene.popMatrix();

        // H right side
        this.scene.pushMatrix();
        this.scene.translate(hSize / 5, 0, 0);
        this.scene.scale(ringThickness, 0.05, hSize * 0.7);
        this.cube.display();
        this.scene.popMatrix();

        // H center bar
        this.scene.pushMatrix();
        this.scene.scale(hSize * 0.35, 0.05, ringThickness);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
        this.scene.popMatrix();
    }

    drawEntranceAndSign() { 
        // Calculate center module offset for correct door positioning
        const centerModuleDepth = this.moduleDepth * 1.5;
        const centerOffset = (centerModuleDepth - this.moduleDepth) / 2;
        
        // Main door on ground floor of center module
        this.scene.pushMatrix();
        
        // Position door at center of front wall, ground floor
        const doorZ = centerModuleDepth / 2 + centerOffset + 0.08;
        const doorY = this.floorHeight * 0.5; // Centered on ground floor
        
        this.scene.translate(0, doorY, doorZ);
        this.scene.scale(0.8, 0.8, 1); // Appropriate door size
        
        this.door.display();
        
        this.scene.popMatrix();

        // "BOMBEIROS" sign above door
        this.scene.pushMatrix();
        
        const signY = this.floorHeight * 1.15; // Above door
        const signZ = doorZ + 0.02; // Slightly in front of door
        
        this.scene.translate(0, signY, signZ);
        
        // "BOMBEIROS" sign with thick letters
        this.scene.pushMatrix();
        this.signMaterial.apply();
        this.scene.scale(2.6, 0.8, 0.08);
        this.cube.display();
        this.scene.popMatrix();
        
        this.scene.popMatrix();
    }

    display() {
        const centerHeight = this.centerFloors * this.floorHeight;
        const sideHeight = this.sideFloors * this.floorHeight;

        // Calculate center module offset
        const centerModuleDepth = this.moduleDepth * 1.5;
        const centerOffset = (centerModuleDepth - this.moduleDepth) / 2;

        // Center module
        this.scene.pushMatrix();
        this.drawModule(this.centerModuleWidth, centerHeight, this.moduleDepth, this.centerFloors, true);
        this.scene.pushMatrix();
        this.scene.translate(0, centerHeight, centerOffset); // Move heliport to center module center
        this.drawHeliport();
        this.scene.popMatrix();
        this.drawEntranceAndSign();
        this.scene.popMatrix();

        // Left module - no recess, aligned by back
        this.scene.pushMatrix();
        this.scene.translate(-(this.centerModuleWidth + this.sideModuleWidth) / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();

        // Right module - no recess, aligned by back
        this.scene.pushMatrix();
        this.scene.translate((this.centerModuleWidth + this.sideModuleWidth) / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();
    }
}