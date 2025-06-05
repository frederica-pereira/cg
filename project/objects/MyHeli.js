import {CGFobject, CGFappearance, CGFtexture} from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';
import { MyCylinder } from './MyCylinder.js';
import { MyParallelepiped } from './MyParallelepiped.js';
import { MyCone } from './MyCone.js';
import { MyCircle } from './MyCircle.js';

export class MyHeli extends CGFobject {
    constructor(scene, x = 0, y = 0, z = 0) {
        super(scene);
        
        // Posição inicial (recebe coordenadas do heliporto)
        this.position = { x, y, z };
        this.initialPosition = { x, y, z };
        
        // Orientação e movimento
        this.orientation = 0;                // Ângulo em torno do eixo Y
        this.velocity = { x: 0, y: 0, z: 0 };
        this.speed = 0;                      // Norma do vetor velocidade
        this.maxSpeed = 4;                   // Velocidade máxima reduzida
        this.acceleration = 0.3;             // Taxa de aceleração (reduzida para suavidade)
        this.rotationSpeed = 1.5;            // Velocidade de rotação
        
        // Estado do helicóptero
        this.state = 'landed';               // landed, flying, landing, takeoff
        this.cruisingHeight = 12;            // Altura de cruzeiro (relativa à posição inicial)
        this.speedFactor = 1;                // Fator de velocidade (ajustável pela GUI)
        
        // Animação das hélices
        this.propellerRotation = 0;
        this.rearPropellerRotation = 0;
        this.propellerSpeed = 0;             // Velocidade das hélices principais
        this.maxPropellerSpeed = 15;         // Velocidade máxima das hélices
        
        // Movement properties
        this.tilt = { x: 0, z: 0 };         // Inclinação para efeito de movimento
        this.maxTilt = 0.2;                 // Inclinação máxima reduzida
        
        // Auto-pilot para aterragem
        this.autoLanding = false;
        this.landingTarget = { x: 0, y: 0, z: 0 };
        
        // Bucket state
        this.hasWater = false;
        this.bucketDeployed = false;
        this.bucketHeight = -4; // valor inicial para balde recolhido
        this.deployedBucketHeight = -2.6; // valor para balde totalmente descido (ajusta conforme necessário)
        
        this.initComponents();
        this.initMaterials();
    }
    
    initComponents() {
        // Main body components
        this.cockpit = new MySphere(this.scene, 16, 8);
        this.tailCone = new MyCone(this.scene, 8, 1);
        this.tail = new MySphere(this.scene, 8, 6);
        this.tailBoom = new MyCylinder(this.scene, 8, 1);

        // Propellers
        this.mainRotor = new MyCylinder(this.scene, 4, 1);
        this.rearRotor = new MyCylinder(this.scene, 4, 1);
        this.rotorBlade = new MyParallelepiped(this.scene);
        
        // Landing gear
        this.landingSkid = new MyCylinder(this.scene, 8, 1);
        
        // Bucket
        this.rope = new MyCylinder(this.scene, 8, 1);
        this.basket = new MyCylinder(this.scene, 16, 1);
        this.basketBottom = new MySphere(this.scene, 16, 8, false, 1);
    }
    
    initMaterials() {
        this.scene.gl.disable(this.scene.gl.BLEND);

        this.heliTexture = new CGFtexture(this.scene, "./textures/textura.jpg");

        // Cockpit material
        this.cockpitMaterial = new CGFappearance(this.scene);
        this.cockpitMaterial.setAmbient(0.2, 0.2, 0.3, 1.0);
        this.cockpitMaterial.setDiffuse(0.3, 0.3, 0.5, 1.0);
        this.cockpitMaterial.setSpecular(0.8, 0.8, 0.9, 1.0);
        this.cockpitMaterial.setShininess(100.0);
        
        // Body material
        this.bodyMaterial = new CGFappearance(this.scene);
        this.bodyMaterial.setAmbient(0.6, 0.2, 0.2, 1.0);
        this.bodyMaterial.setDiffuse(0.8, 0.25, 0.25, 1.0);
        this.bodyMaterial.setSpecular(0.6, 0.6, 0.6, 1.0);
        this.bodyMaterial.setTexture(this.heliTexture);
        this.bodyMaterial.setShininess(50.0);
        this.bodyMaterial.setTextureWrap('REPEAT', 'REPEAT');
        
        // Solid sphere material for cockpit
        this.solidSphereMaterial = new CGFappearance(this.scene);
        this.solidSphereMaterial.setAmbient(0.6, 0.2, 0.2, 1.0);
        this.solidSphereMaterial.setDiffuse(0.8, 0.25, 0.25, 1.0);
        this.solidSphereMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.solidSphereMaterial.setTexture(this.heliTexture);
        this.solidSphereMaterial.setShininess(60.0);
        
        // Rotor material
        this.rotorMaterial = new CGFappearance(this.scene);
        this.rotorMaterial.setAmbient(0.3, 0.3, 0.3, 1.0);
        this.rotorMaterial.setDiffuse(0.4, 0.4, 0.4, 1.0);
        this.rotorMaterial.setSpecular(0.8, 0.8, 0.8, 1.0);
        this.rotorMaterial.setShininess(80.0);
        
        // Landing gear material
        this.gearMaterial = new CGFappearance(this.scene);
        this.gearMaterial.setAmbient(0.1, 0.1, 0.1, 1.0);
        this.gearMaterial.setDiffuse(0.2, 0.2, 0.2, 1.0);
        this.gearMaterial.setSpecular(0.3, 0.3, 0.3, 1.0);
        this.gearMaterial.setShininess(30.0);
        
        // Rope material
        this.ropeMaterial = new CGFappearance(this.scene);
        this.ropeMaterial.setAmbient(0.1, 0.08, 0.05, 1.0);
        this.ropeMaterial.setDiffuse(0.2, 0.15, 0.1, 1.0);
        this.ropeMaterial.setSpecular(0.1, 0.1, 0.1, 1.0);
        this.ropeMaterial.setShininess(5.0);

        // Basket material
        this.basketMaterial = new CGFappearance(this.scene);
        this.basketMaterial.setAmbient(0.8, 0.4, 0.1, 1.0);
        this.basketMaterial.setDiffuse(1.0, 0.6, 0.2, 1.0);
        this.basketMaterial.setSpecular(0.3, 0.2, 0.1, 1.0);
        this.basketMaterial.setShininess(20.0);
    }
    
    // Método para rotação do helicóptero
    turn(v) {
        // Atualiza orientação
        this.orientation += v * this.rotationSpeed * this.speedFactor * 0.01; // menos sensível
        // Atualiza direção do vetor velocidade mantendo a norma
        const norm = this.speed;
        this.velocity.x = Math.sin(this.orientation) * norm;
        this.velocity.z = Math.cos(this.orientation) * norm;
    }
    
    // Método para aceleração/desaceleração
    accelerate(v) {
        // Atualiza norma do vetor velocidade
        this.speed += v * this.acceleration * this.speedFactor;
        // Permitir andar para trás (velocidade negativa)
        if (this.speed > this.maxSpeed) this.speed = this.maxSpeed;
        if (this.speed < -this.maxSpeed/2) this.speed = -this.maxSpeed/2; // Limite para trás (mais lento)
        // Mantém direção
        this.velocity.x = Math.sin(this.orientation) * this.speed;
        this.velocity.z = Math.cos(this.orientation) * this.speed;

        // Ajustar velocidade das hélices proporcionalmente à velocidade (usar valor absoluto)
        const minPropSpeed = this.state === 'flying' ? this.maxPropellerSpeed * 0.3 : 0;
        this.propellerSpeed = Math.max(minPropSpeed, this.maxPropellerSpeed * (Math.abs(this.speed) / this.maxSpeed + 0.3));

        // Aplicar inclinação para frente/trás
        this.tilt.x = -Math.max(-this.maxTilt, Math.min(this.maxTilt, -v * this.maxTilt * 0.5));
        
        console.log(`Accelerating: speed=${this.speed.toFixed(2)}, velocity=(${this.velocity.x.toFixed(2)}, ${this.velocity.z.toFixed(2)})`);
    }
    
    // Método para subir o helicóptero
    takeoff() {
        if (this.state === 'landed') {
            this.state = 'takeoff';
            this.propellerSpeed = this.maxPropellerSpeed * 0.7; // Inicia as hélices
            this.bucketDeployed = false; // <-- Garante que o balde está recolhido ao levantar voo
            this.bucketHeight = -4;      // <-- Garante que o balde está recolhido ao levantar voo
            console.log("Takeoff iniciado");
        }
    }

    
    // Método para descer o helicóptero
    land() {
        if (this.state === 'flying') {
            this.state = 'landing';
            this.autoLanding = false;
            this.landingTarget = { x: this.position.x, y: 1.2, z: this.position.z };
            this.speed = 0;
            this.velocity = { x: 0, y: 0, z: 0 };
            console.log("Landing initiated - descending to y=1");
        }
    }
    
    // Método para resetar posição e estado
    reset() {
        this.position = { ...this.initialPosition };
        this.position.y = this.initialPosition.y; // Forçar altura inicial
        this.orientation = 0;
        this.velocity = { x: 0, y: 0, z: 0 };
        this.speed = 0;
        this.state = 'landed';
        this.propellerSpeed = 0;
        this.tilt = { x: 0, z: 0 };
        this.bucketDeployed = false; // <-- recolhe o balde
        this.bucketHeight = -4;      // <-- recolhe o balde
    }

    
    // Método de atualização
    update(deltaTime) {
        // Atualiza rotação das hélices
        this.propellerRotation += this.propellerSpeed * deltaTime;
        this.rearPropellerRotation += this.propellerSpeed * 1.5 * deltaTime;
        
        // Normalizar rotações
        this.propellerRotation %= (2 * Math.PI);
        this.rearPropellerRotation %= (2 * Math.PI);
        
        // Atualiza posição baseado na velocidade (APENAS quando flying)
        if (this.state === 'flying' && !this.autoLanding) {
            this.position.x += this.velocity.x * deltaTime;
            this.position.z += this.velocity.z * deltaTime;
        }
        
        // Atualiza altura baseado no estado
        switch(this.state) {
            case 'takeoff':
                const targetHeight = this.initialPosition.y + this.cruisingHeight;
                this.position.y = Math.min(this.position.y + 6 * deltaTime, targetHeight);
                if (this.position.y >= targetHeight) {
                    this.state = 'flying';
                    console.log(`Takeoff complete - now flying at height: ${this.position.y.toFixed(2)}`);
                }
                break;
                
            case 'landing':
                // Desce até ao nível y=1
                this.position.y = Math.max(this.position.y - 4 * deltaTime, 1.2);
                if (this.position.y <= 1.2) {
                    this.position.y = 1.2;
                    this.state = 'landed';
                    this.propellerSpeed = 0;
                    this.autoLanding = false;
                    this.bucketDeployed = false;
                    this.tilt = { x: 0, z: 0 };
                    this.speed = 0;
                    this.velocity = { x: 0, y: 0, z: 0 };
                    console.log("Landing complete at y=1");
                }
                break;
            case 'collectingWater':
                // Desce o helicóptero até o balde tocar na água (y do lago + profundidade do balde)
                const lakeY = 0.1; // altura da água (ajusta se necessário)
                const bucketLength = 2; // comprimento do cabo do balde
                this.bucketDeployed = true; // <-- garantir que o balde está sempre visível neste estado
                if (this.position.y > lakeY + bucketLength) {
                    this.position.y -= 4 * deltaTime;
                } else {
                    // Balde está dentro de água
                    this.position.y = lakeY + bucketLength;
                    this.hasWater = true;
                    this.collectingWater = false;
                    this.state = 'waterCollected';
                    this.bucketDeployed = true;
                    console.log("Balde cheio de água:", this.hasWater); // <-- TESTE AQUI
                }
                break;
            case 'waterCollected':
                this.bucketDeployed = true;
                // Testar sempre que está neste estado
                console.log("Estado: waterCollected | Balde cheio?", this.hasWater);
                break;
            case 'releasingWater':
                // Anima a água a cair (podes desenhar um cone/cilindro azul temporário)
                // Após animação, esvazia o balde e volta ao estado flying
                this.hasWater = false;
                this.releasingWater = false;
                this.state = 'flying';
                break;
        }
        
        // Suavizar inclinações
        if (this.state === 'flying') {
            this.tilt.x *= 0.95;
            this.tilt.z *= 0.95;
        }
        
        // Atualizar altura do balde
        if (this.bucketDeployed) {
            this.bucketHeight = Math.max(this.bucketHeight - 8 * deltaTime, this.deployedBucketHeight);
        } else {
            this.bucketHeight = Math.min(this.bucketHeight + 8 * deltaTime, -4);
        }
        
        // Limitar posição para não sair da cena
        this.position.x = Math.max(-50, Math.min(50, this.position.x));
        this.position.z = Math.max(-50, Math.min(50, this.position.z));
    }
    
    // Método para ajustar o fator de velocidade via GUI
    setSpeedFactor(value) {
        this.speedFactor = value;
    }
    
    drawBasketAndRope() {

        const ropeLength = Math.abs(this.bucketHeight);
        const ropeThickness = 0.03;
        const ropeStartY = -2.0;

        const basketHeight = 0.6;
        const basketRadius = 0.4;
        const basketY = this.bucketHeight - basketHeight/2;

        // Draw the rope
        this.ropeMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, ropeStartY - ropeLength/2, 0);
        this.scene.scale(ropeThickness, ropeLength, ropeThickness);
        this.rope.display();
        this.scene.popMatrix();

        // Draw the basket
        this.basketMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, basketY, 0);
        // Adiciona esta linha para rodar o balde para a horizontal:
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.scale(basketRadius, basketHeight, basketRadius);
        this.basket.display();
        this.scene.popMatrix();

        // Draw the basket bottom
        this.scene.pushMatrix();
        this.scene.translate(0, basketY - basketHeight/2, 0);
        this.scene.scale(basketRadius * 0.9, basketRadius * 0.3, basketRadius * 0.9);
        this.basketBottom.display();
        this.scene.popMatrix();

        // --- Tampa azul se o balde estiver cheio ---
        if (this.hasWater) {
            // Material azul
            if (!this.bucketLidMaterial) {
                this.bucketLidMaterial = new CGFappearance(this.scene);
                this.bucketLidMaterial.setAmbient(0.1, 0.1, 0.8, 1.0);
                this.bucketLidMaterial.setDiffuse(0.2, 0.2, 1.0, 1.0);
                this.bucketLidMaterial.setSpecular(0.5, 0.5, 1.0, 1.0);
                this.bucketLidMaterial.setShininess(10.0);
            }
            this.bucketLidMaterial.apply();

            // Tampa: círculo no topo do balde
            if (!this.bucketLid) {
                // Usa o teu círculo, ou cria um simples
                this.bucketLid = new MyCircle(this.scene, 20);
            }
            this.scene.pushMatrix();
            this.scene.translate(0, basketY + basketHeight/2, 0); // topo do balde
            this.scene.scale(basketRadius, 1, basketRadius);
            this.scene.rotate(-Math.PI/2, 1, 0, 0); // para ficar na horizontal
            this.bucketLid.display();
            this.scene.popMatrix();
        }
    }
    
    display() {
        this.scene.pushMatrix();

        // SEMPRE usar a posição interna do helicóptero
        this.scene.translate(this.position.x, this.position.y, this.position.z);
        this.scene.rotate(this.orientation, 0, 1, 0);
        
        // Aplicar inclinação baseada no movimento
        this.scene.rotate(this.tilt.x, 1, 0, 0);
        this.scene.rotate(this.tilt.z, 0, 0, 1);

        // Main body
        this.scene.gl.disable(this.scene.gl.BLEND);
        this.scene.gl.enable(this.scene.gl.DEPTH_TEST);
        this.solidSphereMaterial.apply();
        
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
        
        this.scene.pushMatrix();
        this.scene.scale(2.5, 2, 2.5);
        this.cockpit.display();
        this.scene.popMatrix();
        
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
        
        // Tail boom sections
        this.bodyMaterial.apply();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -2.45);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(0.6, 0.6, 2.0);
        this.tailBoom.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -4.2);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(0.42, 0.42, 2);
        this.tailBoom.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -5.9);
        this.scene.rotate(Math.PI, 0, 1, 0);
        this.scene.scale(0.3, 0.3, 1.5);
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // Tail end cap
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -7.4);
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
        this.scene.scale(0.15, 0.15, 0.2);
        this.cockpit.display();
        this.scene.popMatrix();
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
        
        // Rotor systems
        this.drawMainRotor();
        this.drawRearRotor();
        this.drawLandingGear();
        this.drawBasketAndRope();
        
        this.scene.popMatrix();
    }
    
    drawMainRotor() {
        this.scene.pushMatrix();
        this.scene.translate(0, 2.2, 0);
        this.scene.rotate(this.propellerRotation, 0, 1, 0);
        
        // Rotor mast
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(0.1, 0.05, 0.1);
        this.tailBoom.display();
        this.scene.popMatrix();
        
        // Rotor hub
        this.scene.gl.disable(this.scene.gl.CULL_FACE);
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.translate(0, -0.05, 0);
        this.scene.scale(0.3, 0.2, 0.3);
        this.cockpit.display();
        this.scene.popMatrix();
        this.scene.gl.enable(this.scene.gl.CULL_FACE);
        
        // Main rotor blades
        for (let i = 0; i < 4; i++) {
            this.scene.pushMatrix();
            this.scene.rotate(i * Math.PI/2, 0, 1, 0);
            this.scene.translate(2.5, -0.05, 0);
            this.scene.scale(6.5, 0.15, 0.4);
            this.rotorBlade.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
    
    drawRearRotor() {
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -7.8);
        this.scene.rotate(Math.PI/2, 0, 0, 1);
        this.scene.rotate(this.rearPropellerRotation, 1, 0, 0);
        
        // Rear rotor hub
        this.rotorMaterial.apply();
        this.scene.pushMatrix();
        this.scene.scale(0.1, 0.1, 0.1);
        this.cockpit.display();
        this.scene.popMatrix();
        
        // Rear rotor blades
        for (let i = 0; i < 4; i++) {
            this.scene.pushMatrix();
            this.scene.rotate(i * Math.PI/2, 1, 0, 0);
            this.scene.translate(0, 0.6, 0);
            this.scene.scale(0.1, 1.0, 0.1);
            this.rotorBlade.display();
            this.scene.popMatrix();
        }
        
        this.scene.popMatrix();
    }
    
    drawLandingGear() {
        this.gearMaterial.apply();
        
        // Landing skids
        this.scene.pushMatrix();
        this.scene.translate(-1.5, -2.2, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.scale(0.1, 3, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
        
        this.scene.pushMatrix();
        this.scene.translate(1.5, -2.2, 0);
        this.scene.rotate(Math.PI/2, 1, 0, 0);
        this.scene.scale(0.1, 3, 0.1);
        this.landingSkid.display();
        this.scene.popMatrix();
        
        // Support struts
        const strutPositions = [
            [-1.5, -1.7, 1], [-1.5, -1.7, -1],
            [1.5, -1.7, 1], [1.5, -1.7, -1]
        ];
        
        for (let pos of strutPositions) {
            this.scene.pushMatrix();
            this.scene.translate(pos[0], pos[1], pos[2]);
            this.scene.scale(0.1, 0.7, 0.1);
            this.landingSkid.display();
            this.scene.popMatrix();
        }
    }
    
    startCollectingWater() {
        if (this.state === 'flying' && !this.hasWater && !this.collectingWater) {
            this.state = 'collectingWater';
            this.collectingWater = true;
            this.speed = 0;
            this.velocity = { x: 0, y: 0, z: 0 };
            this.bucketDeployed = true;
            this.bucketHeight = -4; // <-- começa recolhido, desce normalmente
        }
    }

    releaseWater() {
        if (this.hasWater && !this.releasingWater) {
            this.releasingWater = true;
            this.state = 'releasingWater';
        }
    }
}