import { CGFappearance, CGFobject, CGFtexture } from '../../lib/CGF.js';
import { MyWindow } from './MyWindow.js';
import { MyUnitCube } from './MyUnitCube.js';
import { MyCircle } from './MyCircle.js';
import { MyDoor } from './MyDoor.js';

/**
 * MyBuilding - representa o edifício dos bombeiros
 */
export class MyBuilding extends CGFobject {
    constructor(scene, params) {
        super(scene);
        this.scene = scene;

        // Parâmetros do edifício
        this.totalWidth = params.totalWidth || 30;
        this.sideFloors = params.sideFloors || 3;
        this.windowsPerFloor = params.windowsPerFloor || 3;
        this.windowTexture = params.windowTexture;
        this.signTexture = params.signTexture; // Nova textura para a placa
        this.buildingColor = [0.9, 0.9, 0.9];

        // Calcular dimensões dos módulos - profundidade mais quadrada
        this.centerModuleWidth = this.totalWidth * 0.4;
        this.sideModuleWidth = this.totalWidth * 0.3;
        this.moduleDepth = this.centerModuleWidth * 0.6; // Ajustado para ficar mais quadrado
        this.floorHeight = this.centerModuleWidth * 0.25;
        this.centerFloors = this.sideFloors + 1;

        // Objetos base
        this.cube = new MyUnitCube(scene);
        this.window = new MyWindow(scene, this.windowTexture);
        this.door = new MyDoor(scene, this.windowTexture); // Usar a mesma textura da janela
        this.circle = new MyCircle(scene, 50);

        // Materiais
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

        // Material para a placa com textura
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

        // Usar profundidade específica - maior para o módulo central
        const moduleDepth = isCenter ? this.moduleDepth * 1.5 : this.moduleDepth;
        
        // Para o módulo central, ajustar posição para alinhar parede traseira
        const offsetZ = isCenter ? (moduleDepth - this.moduleDepth) / 2 : 0;

        // Parede frontal
        this.scene.pushMatrix();
        this.scene.translate(0, height / 2, moduleDepth / 2 + offsetZ);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Parede traseira - mantém posição fixa
        this.scene.pushMatrix();
        this.scene.translate(0, height / 2, -this.moduleDepth / 2);
        this.scene.scale(width, height, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Parede esquerda
        this.scene.pushMatrix();
        this.scene.translate(-width / 2, height / 2, offsetZ);
        this.scene.scale(0.1, height, moduleDepth);
        this.cube.display();
        this.scene.popMatrix();

        // Parede direita
        this.scene.pushMatrix();
        this.scene.translate(width / 2, height / 2, offsetZ);
        this.scene.scale(0.1, height, moduleDepth);
        this.cube.display();
        this.scene.popMatrix();

        // Telhado
        this.scene.pushMatrix();
        this.scene.translate(0, height + 0.05, offsetZ);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        this.scene.scale(width, moduleDepth, 0.1);
        this.cube.display();
        this.scene.popMatrix();

        // Janelas
        const spacing = width / (this.windowsPerFloor + 1);
        const z = moduleDepth / 2 + 0.06 + offsetZ;
        for (let floor = 0; floor < floors; floor++) {
            if (isCenter && floor === 0) continue;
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
        // Círculos mais finos - aumentando a diferença entre raios
        const outerRadius = size * 0.45; // Círculo vermelho 
        const innerRadius = size * 0.35; // Círculo cinza (mais próximo do externo = anel mais fino)

        this.scene.pushMatrix();
        this.scene.translate(0, 0.2, 0); // Bem acima do telhado

        // Círculo vermelho grande (base do anel)
        this.scene.pushMatrix();
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(outerRadius, outerRadius, 1);
        this.redMaterial.apply();
        this.circle.display();
        this.scene.popMatrix();

        // Círculo cinza maior por cima (para criar anel mais fino)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.01, 0); // Ligeiramente acima do círculo vermelho
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        this.scene.scale(innerRadius, innerRadius, 1);
        this.buildingMaterial.apply(); // Usar material cinza do edifício
        this.circle.display();
        this.scene.popMatrix();

        // Letra H vermelha no centro (mesma grossura do anel)
        const ringThickness = (outerRadius - innerRadius); // Grossura do anel vermelho
        this.scene.pushMatrix();
        this.scene.translate(0, 0.02, 0);
        this.redMaterial.apply();

        // H esquerda
        this.scene.pushMatrix();
        this.scene.translate(-hSize / 5, 0, 0);
        this.scene.scale(ringThickness, 0.05, hSize * 0.7);
        this.cube.display();
        this.scene.popMatrix();

        // H direita
        this.scene.pushMatrix();
        this.scene.translate(hSize / 5, 0, 0);
        this.scene.scale(ringThickness, 0.05, hSize * 0.7);
        this.cube.display();
        this.scene.popMatrix();

        // H meio
        this.scene.pushMatrix();
        this.scene.scale(hSize * 0.35, 0.05, ringThickness);
        this.cube.display();
        this.scene.popMatrix();

        this.scene.popMatrix();
        this.scene.popMatrix();
    }

    drawEntranceAndSign() { 
        // Calcular offset do módulo central para posicionar a porta corretamente
        const centerModuleDepth = this.moduleDepth * 1.5;
        const centerOffset = (centerModuleDepth - this.moduleDepth) / 2;
        
        // Porta principal no térreo do módulo central
        this.scene.pushMatrix();
        
        // Posicionar porta no centro da parede frontal, no térreo
        const doorZ = centerModuleDepth / 2 + centerOffset + 0.08;
        const doorY = this.floorHeight * 0.5; // Centrada no térreo
        
        this.scene.translate(0, doorY, doorZ);
        this.scene.scale(0.8, 0.8, 1); // Tamanho apropriado para a porta
        
        this.door.display();
        
        this.scene.popMatrix();

        // Placa "BOMBEIROS" acima da porta
        this.scene.pushMatrix();
        
        const signY = this.floorHeight * 1.15; // Mais acima da porta
        const signZ = doorZ + 0.02; // Ligeiramente à frente da porta
        
        this.scene.translate(0, signY, signZ);
        
        // Placa "BOMBEIROS" com letras bem gordas
        this.scene.pushMatrix();
        this.signMaterial.apply();
        this.scene.scale(2.6, 0.8, 0.08); // Reduzido ainda mais de 3.2 para 2.6
        this.cube.display();
        this.scene.popMatrix();
        
        // Não precisa mais dos retângulos simulados se a textura estiver carregada
        
        this.scene.popMatrix();
    }

    display() {
        const centerHeight = this.centerFloors * this.floorHeight;
        const sideHeight = this.sideFloors * this.floorHeight;

        // Calcular offset do módulo central
        const centerModuleDepth = this.moduleDepth * 1.5;
        const centerOffset = (centerModuleDepth - this.moduleDepth) / 2;

        // Módulo central
        this.scene.pushMatrix();
        this.drawModule(this.centerModuleWidth, centerHeight, this.moduleDepth, this.centerFloors, true);
        this.scene.pushMatrix();
        this.scene.translate(0, centerHeight, centerOffset); // Mover heliporto para o centro do módulo central
        this.drawHeliport();
        this.scene.popMatrix();
        this.drawEntranceAndSign();
        this.scene.popMatrix();

        // Módulo esquerdo - sem recuo, alinhado pela traseira
        this.scene.pushMatrix();
        this.scene.translate(-(this.centerModuleWidth + this.sideModuleWidth) / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();

        // Módulo direito - sem recuo, alinhado pela traseira
        this.scene.pushMatrix();
        this.scene.translate((this.centerModuleWidth + this.sideModuleWidth) / 2, 0, 0);
        this.drawModule(this.sideModuleWidth, sideHeight, this.moduleDepth, this.sideFloors, false);
        this.scene.popMatrix();
    }
}