import {CGFobject, CGFappearance, CGFtexture} from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyParallelepiped } from './MyParallelepiped.js';
import { MyCone } from './MyCone.js';

export class MyHeli extends CGFobject {
    constructor(scene, x = 0, y = 5, z = 0) {
        super(scene);
        
        // Position
        this.x = x;
        this.y = y;
        this.z = z;
        
        // Animation properties
        this.propellerRotation = 0;
        this.rearPropellerRotation = 0;
        this.propellerSpeed = 0;
        this.rearPropellerSpeed = 0;
        
        // Movement properties
        this.velocity = { x: 0, y: 0, z: 0 };
        this.orientation = 0; // Rotation around Y axis
        this.tilt = { x: 0, z: 0 }; // Tilting for movement effect
        
        this.initComponents();
        this.initMaterials();
    }
    
    initComponents() {
        // Main body components
        this.cockpit = new MySphere(this.scene, 16, 8); // Main cabin
        this.tailCone = new MyCone(this.scene, 8, 1); // Tail cone
        this.tail = new MySphere(this.scene, 8, 6); // Tail end sphere
        this.tailBoom = new MyCylinder(this.scene, 8, 1); // Tail boom cylinder

        // Propellers
        this.mainRotor = new MyCylinder(this.scene, 4, 1); // Main rotor shaft
        this.rearRotor = new MyCylinder(this.scene, 4, 1); // Rear rotor shaft
        this.rotorBlade = new MyParallelepiped(this.scene); // Rotor blades
        
        // Landing gear
        this.landingSkid = new MyCylinder(this.scene, 8, 1);
        
        // Bucket
        this.rope = new MyCylinder(this.scene, 8, 1);
        this.basket = new MyCylinder(this.scene, 16, 1);
        this.basketBottom = new MySphere(this.scene, 16, 8, false, 1);
    }
    
    initMaterials() {
        // Disable blending to ensure solid materials
        this.scene.gl.disable(this.scene.gl.BLEND);

        this.heliTexture = new CGFtexture(this.scene, "./textures/textura.jpg");

        // Cockpit material (glass/metal)
        this.cockpitMaterial = new CGFappearance(this.scene);
        this.cockpitMaterial.setAmbient(0.2, 0.2, 0.3, 1.0);
        this.cockpitMaterial.setDiffuse(0.3, 0.3, 0.5, 1.0);
        this.cockpitMaterial.setSpecular(0.8, 0.8, 0.9, 1.0);
        this.cockpitMaterial.setShininess(100.0);
        
        // Body material (painted metal) - medium dark red for tail
        this.bodyMaterial = new CGFappearance(this.scene);
        this.bodyMaterial.setAmbient(0.6, 0.2, 0.2, 1.0); // Lighter dark red ambient
        this.bodyMaterial.setDiffuse(0.8, 0.25, 0.25, 1.0); // Lighter dark red diffuse
        this.bodyMaterial.setSpecular(0.6, 0.6, 0.6, 1.0);
        this.bodyMaterial.setTexture(this.heliTexture);
        this.bodyMaterial.setShininess(50.0);
        this.bodyMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        // Create a dedicated solid sphere material for cockpit - medium dark red
        this.solidSphereMaterial = new CGFappearance(this.scene);
        this.solidSphereMaterial.setAmbient(0.6, 0.2, 0.2, 1.0); // Lighter dark red ambient
        this.solidSphereMaterial.setDiffuse(0.8, 0.25, 0.25, 1.0); // Lighter dark red diffuse
        this.solidSphereMaterial.setSpecular(0.8, 0.8, 0.8, 1.0); // Bright metallic highlights
        this.solidSphereMaterial.setTexture(this.heliTexture);
        this.solidSphereMaterial.setShininess(60.0);
        
        // Rotor material (metal)
        this.rotorMaterial = new CGFappearance(this.scene);
        this.rotorMaterial.setAmbient(0.3, 0.3, 0.3, 1.0);
        this.rotorMaterial.setDiffuse(0.4, 0.4, 0.4, 1.0);
        this.rotorMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.rotorMaterial.setShininess(80.0);
        
        // Landing gear material (black metal)
        this.gearMaterial = new CGFappearance(this.scene);
        this.gearMaterial.setAmbient(0.1, 0.1, 0.1, 1.0);
        this.gearMaterial.setDiffuse(0.2, 0.2, 0.2, 1.0);
        this.gearMaterial.setSpecular(0.3, 0.3, 0.3, 1.0);
        this.gearMaterial.setShininess(30.0);
        
        // Bucket material (orange/yellow)
        this.bucketMaterial = new CGFappearance(this.scene);
        this.bucketMaterial.setAmbient(0.8, 0.5, 0.1, 1.0);
        this.bucketMaterial.setDiffuse(0.9, 0.6, 0.2, 1.0);
        this.bucketMaterial.setSpecular(0.3, 0.3, 0.3, 1.0);
        this.bucketMaterial.setShininess(40.0);
        
        // Cable material (dark metal)
        this.cableMaterial = new CGFappearance(this.scene);
        this.cableMaterial.setAmbient(0.1, 0.1, 0.1, 1.0);
        this.cableMaterial.setDiffuse(0.15, 0.15, 0.15, 1.0);
        this.cableMaterial.setSpecular(0.2, 0.2, 0.2, 1.0);
        this.cableMaterial.setShininess(20.0);

        // Add rope material (dark brown/black)
        this.ropeMaterial = new CGFappearance(this.scene);
        this.ropeMaterial.setAmbient(0.1, 0.08, 0.05, 1.0);
        this.ropeMaterial.setDiffuse(0.2, 0.15, 0.1, 1.0);
        this.ropeMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.ropeMaterial.setShininess(5.0);

        // Add basket material (orange/yellow for visibility)
        this.basketMaterial = new CGFappearance(this.scene);
        this.basketMaterial.setAmbient(0.8, 0.4, 0.1, 1.0);
        this.basketMaterial.setDiffuse(1.0, 0.6, 0.2, 1.0);
        this.basketMaterial.setSpecular(0.3, 0.2, 0.1, 1.0);
        this.basketMaterial.setShininess(20.0);
    }
    
    update(deltaTime) {
        // Update propeller rotations
        if (this.propellerSpeed > 0) {
            this.propellerRotation += this.propellerSpeed * deltaTime;
            this.rearPropellerRotation += this.rearPropellerSpeed * deltaTime;
        }
        
        // Apply movement
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
        this.z += this.velocity.z * deltaTime;
        
        // Add some realistic constraints
        if (this.y < 1) this.y = 1; // Don't go below ground
        if (this.y > 20) this.y = 20; // Height limit
    }
    
    drawBasketAndRope() {
        // Rope parameters
        const ropeLength = 2.0;
        const ropeThickness = 0.03;
        const ropeStartY = -2.0; // Start from bottom of cockpit
        
        // Basket parameters
        const basketHeight = 0.6;
        const basketRadius = 0.4;
        const basketY = ropeStartY - ropeLength - basketHeight/2;
        
        // Draw the rope
        this.ropeMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, ropeStartY - ropeLength/2, 0);
        this.scene.scale(ropeThickness, ropeLength, ropeThickness);
        this.rope.display();
        this.scene.popMatrix();
        
        // Draw the basket (cylinder)
        this.basketMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, basketY, 0);
        this.scene.scale(basketRadius, basketHeight, basketRadius);
        this.basket.display();
        this.scene.popMatrix();
        
        // Draw the basket bottom (rounded)
        this.scene.pushMatrix();
        this.scene.translate(0, basketY - basketHeight/2, 0);
        this.scene.scale(basketRadius * 0.9, basketRadius * 0.3, basketRadius * 0.9);
        this.basketBottom.display();
        this.scene.popMatrix();
    }
    
    display() {
        // Ensure solid rendering
        this.scene.gl.disable(this.scene.gl.BLEND);
        this.scene.gl.enable(this.scene.gl.DEPTH_TEST);
        this.scene.gl.depthFunc(this.scene.gl.LEQUAL);
        
        this.scene.pushMatrix();
        
        // Position helicopter
        this.scene.translate(this.x, this.y, this.z);
        this.scene.rotate(this.orientation, 0, 1, 0);
        
        // Apply tilt for movement effect
        this.scene.rotate(this.tilt.x, 1, 0, 0);
        this.scene.rotate(this.tilt.z, 0, 0, 1);
        
        // Main body - large sphere (cockpit/cabin)
        // Force material application and rendering settings for solid sphere
        this.scene.gl.disable(this.scene.gl.BLEND);
        this.scene.gl.enable(this.scene.gl.DEPTH_TEST);
        this.solidSphereMaterial.apply(); // Use dedicated solid sphere material
        
        // Disable face culling for sphere to ensure it's completely solid
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
        
        this.scene.pushMatrix();
        this.scene.scale(2.5, 2, 2.5); // Large spherical main body
        this.cockpit.display();
        this.scene.popMatrix();
        
        // Re-enable face culling for other objects
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
        
        // Tail boom - cylindrical that narrows down
        this.bodyMaterial.apply();
        
        // Main tail boom section (thicker) - starts from cockpit and goes back
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -2.45); // Start just slightly closer to the cockpit sphere
        this.scene.rotate(Math.PI, 0, 1, 0); // Rotate 180 degrees to face backwards
        this.scene.scale(0.6, 0.6, 2.0); // Slightly thicker (was 0.5, 0.5)
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // Middle tail boom section (medium) - continues backward
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -4.2); // Adjusted to connect with further shortened first cylinder
        this.scene.rotate(Math.PI, 0, 1, 0); // Rotate 180 degrees to face backwards
        this.scene.scale(0.42, 0.42, 2); // Slightly thicker (was 0.35, 0.35)
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // End tail boom section (narrower) - final section
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -5.9); // Adjusted to connect with middle cylinder
        this.scene.rotate(Math.PI, 0, 1, 0); // Rotate 180 degrees to face backwards
        this.scene.scale(0.3, 0.3, 1.5); // Slightly thicker (was 0.25, 0.25)
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // Tail end cap (much smaller) - same material as rotor hub
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -7.4); // Position at end of final tail section
        this.scene.gl.disable(this.scene.gl.CULL_FACE); // Disable face culling for solid appearance
        this.scene.scale(0.15, 0.15, 0.2); // Much smaller sphere
        this.cockpit.display(); // Small sphere for end cap
        this.scene.popMatrix();
        this.scene.gl.enable(this.scene.gl.CULL_FACE); // Re-enable face culling
        
        // Main rotor system
        this.drawMainRotor();
        
        // Rear rotor system
        this.drawRearRotor();
        
        // Landing gear
        this.drawLandingGear();
        
        this.drawBasketAndRope();
        
        this.scene.popMatrix();
    }
    
    drawMainRotor() {
        this.scene.pushMatrix();
        this.scene.translate(0, 2.2, 0);
        // this.scene.rotate(this.propellerRotation, 0, 1, 0); // Commented for static view
        
        // Rotor mast - very short (almost invisible)
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(0.1, 0.05, 0.1); // Very minimal mast
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // Rotor hub - sitting at cockpit level or below
        this.scene.gl.disable(this.scene.gl.CULL_FACE); // Ensure solid rendering
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, -0.05, 0); // Below cockpit center for integrated look
        this.scene.scale(0.3, 0.2, 0.3);
        this.cockpit.display();
        this.scene.popMatrix();
        this.scene.gl.enable(this.scene.gl.CULL_FACE); // Re-enable face culling
        
        // Main rotor blades - 4 distinct thin blades 
        // Blade 1 (0 degrees) - extends along positive X
        this.scene.pushMatrix();
        this.scene.translate(2.5, -0.05, 0); // Position along positive X (shortened)
        this.scene.scale(6.5, 0.15, 0.4); // Shorter length=6.5, thin height=0.15, very narrow width=0.4
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 2 (90 degrees) - extends along positive Z, rotated 90°
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 1, 0); // Rotate 90° around Y axis
        this.scene.translate(2.5, -0.05, 0); // Same positioning as blade 1 after rotation
        this.scene.scale(6.5, 0.15, 0.4); // Same scaling as blade 1
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 3 (180 degrees) - extends along negative X
        this.scene.pushMatrix();
        this.scene.translate(-2.5, -0.05, 0); // Position along negative X (shortened)
        this.scene.scale(6.5, 0.15, 0.4); // Shorter length=6.5, thin height=0.15, very narrow width=0.4
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 4 (270 degrees) - extends along negative Z, rotated 270°
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI/2, 0, 1, 0); // Rotate -90° around Y axis
        this.scene.translate(2.5, -0.05, 0); // Same positioning as blade 1 after rotation
        this.scene.scale(6.5, 0.15, 0.4); // Same scaling as blade 1
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        this.scene.popMatrix();
    }
    
    drawRearRotor() {
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -7.8); // Position exactly at the end of the helicopter tail, centered with tail sphere
        this.scene.rotate(Math.PI/2, 0, 0, 1); // Rotate 90° around Z axis to make blades in YZ plane (vertical sideways)
        // this.scene.rotate(this.rearPropellerRotation, 1, 0, 0); // Commented for static view - rotates around X axis
        
        // Rear rotor hub (smaller to match tail end)
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(0.1, 0.1, 0.1); // Smaller hub to match smaller tail end
        this.cockpit.display();
        this.scene.popMatrix();
        
        // Rear rotor blades - positioned to touch the hub surface
        // Blade 1 (0 degrees) - extends along positive X
        this.scene.pushMatrix();
        this.scene.translate(0.6, 0, 0); // Position so blade edge touches hub surface (hub radius 0.1 + blade half-length 0.5)
        this.scene.scale(1.0, 0.1, 0.1); // Length=1.0, height=0.1, width=0.1
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 2 (90 degrees) - extends along positive Y (now vertical)
        this.scene.pushMatrix();
        this.scene.rotate(Math.PI/2, 0, 0, 1); // Rotate 90° around Z axis
        this.scene.translate(0.6, 0, 0); // Position so blade edge touches hub surface
        this.scene.scale(1.0, 0.1, 0.1); // Same scaling
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 3 (180 degrees) - extends along negative X
        this.scene.pushMatrix();
        this.scene.translate(-0.6, 0, 0); // Position so blade edge touches hub surface (negative side)
        this.scene.scale(1.0, 0.1, 0.1); // Same scaling
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Blade 4 (270 degrees) - extends along negative Y (now vertical)
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI/2, 0, 0, 1); // Rotate -90° around Z axis
        this.scene.translate(0.6, 0, 0); // Position so blade edge touches hub surface
        this.scene.scale(1.0, 0.1, 0.1); // Same scaling
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        this.scene.popMatrix();
    }
    
    drawLandingGear() {
        this.gearMaterial.apply();
        
        // Left skid - rotated 90° to align with front/rear struts
        this.scene.pushMatrix();
        this.scene.translate(-1.5, -2.2, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0); // Rotated 90° to run front-to-back
        this.scene.scale(0.1, 3, 0.1); // Longer length (3 instead of 2)
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // Right skid - rotated 90° to align with front/rear struts
        this.scene.pushMatrix();
        this.scene.translate(1.5, -2.2, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0); // Rotated 90° to run front-to-back
        this.scene.scale(0.1, 3, 0.1); // Longer length (3 instead of 2)
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // 4 vertical support struts - completely perpendicular
        // Left front strut
        this.scene.pushMatrix();
        this.scene.translate(-1.5, -1.7, 1);
        this.scene.scale(0.1, 0.7, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // Left rear strut
        this.scene.pushMatrix();
        this.scene.translate(-1.5, -1.7, -1);
        this.scene.scale(0.1, 0.7, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // Right front strut
        this.scene.pushMatrix();
        this.scene.translate(1.5, -1.7, 1);
        this.scene.scale(0.1, 0.7, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // Right rear strut
        this.scene.pushMatrix();
        this.scene.translate(1.5, -1.7, -1);
        this.scene.scale(0.1, 0.7, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
    }
    
    drawBucket() {
        // Cable
        this.cableMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, this.bucketHeight/2, 0);
        this.scene.scale(0.03, -this.bucketHeight, 0.03);
        this.cable.display();
        this.scene.popMatrix();
        
        // Bucket hook/attachment
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, this.bucketHeight + 0.8, 0);
        this.scene.scale(0.1, 0.1, 0.1);
        this.bucketBottom.display();
        this.scene.popMatrix();
        
        // Bucket
        this.bucketMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, this.bucketHeight, 0);
        
        // Bucket body - more realistic shape
        this.scene.pushMatrix();
        this.scene.scale(1.2, 1.5, 1.2);
        this.bucket.display();
        this.scene.popMatrix();
        
        // Bucket bottom - rounded
        this.scene.pushMatrix();
        this.scene.translate(0, -0.7, 0);
        this.scene.scale(1.2, 0.4, 1.2);
        this.bucketBottom.display();
        this.scene.popMatrix();
        
        // Bucket handles
        this.rotorMaterial.apply();
        for (let side of [-1, 1]) {
            this.scene.pushMatrix();
            this.scene.translate(side * 1.3, 0.5, 0);
            this.scene.rotate(Math.PI/2, 0, 0, 1);
            this.scene.scale(0.05, 0.3, 0.05);
            this.cable.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
    
    drawDetails() {
        // Cockpit windows on the main sphere
        this.cockpitMaterial.apply();
        
        // Front windscreen
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 2.3);
        this.scene.rotate(-Math.PI/6, 1, 0, 0);
        this.scene.scale(2, 0.02, 1.5);
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Side windows (left)
        this.scene.pushMatrix();
        this.scene.translate(-2.2, 0.3, 0);
        this.scene.rotate(Math.PI/2, 0, 1, 0);
        this.scene.scale(2, 0.02, 1.5);
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Side windows (right)
        this.scene.pushMatrix();
        this.scene.translate(2.2, 0.3, 0);
        this.scene.rotate(-Math.PI/2, 0, 1, 0);
        this.scene.scale(2, 0.02, 1.5);
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Engine housing on top of sphere
        this.bodyMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 2.2, -0.5);
        this.scene.scale(1.5, 0.5, 1.8);
        this.cockpit.display();
        this.scene.popMatrix();
        
        // Landing lights
        this.cockpitMaterial.apply();
        for (let side of [-0.8, 0.8]) {
            this.scene.pushMatrix();
            this.scene.translate(side, -1.5, 2);
            this.scene.scale(0.2, 0.2, 0.1);
            this.cockpit.display();
            this.scene.popMatrix();
        }
        
        // Antenna on top
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 2.8, -1);
        this.scene.scale(0.03, 0.8, 0.03);
        this.cable.display();
        this.scene.popMatrix();
        
        // Tail fin on the cylindrical tail
        this.bodyMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0.8, -6.5);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.scale(0.05, 1.5, 1.2);
        this.rotorBlade.display();
        this.scene.popMatrix();
        
        // Horizontal stabilizer
        this.bodyMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, -0.2, -7);
        this.scene.rotate(Math.PI/2, 0, 0, 1);
        this.scene.scale(0.05, 2, 0.8);
        this.rotorBlade.display();
        this.scene.popMatrix();
    }
}
