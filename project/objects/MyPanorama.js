import { CGFobject, CGFappearance } from '../../lib/CGF.js';
import { MySphere } from './MySphere.js';

/**
 * MyPanorama - panorama 360º usando esfera invertida
 */
export class MyPanorama extends CGFobject {
    /**
     * @param {CGFscene} scene - A cena CGF
     * @param {CGFtexture} texture - Textura panorâmica equirretangular
     */
    constructor(scene, texture) {
        super(scene);
        this.scene = scene;
        this.texture = texture;

        // Criar esfera invertida para panorama usando seu MySphere
        // Mais detalhes para panorama suave
        this.sphere = new MySphere(scene, 32, 16, true); // 32 slices, 16 stacks, invertida

        // Material apenas com componente emissiva (conforme guião)
        this.material = new CGFappearance(scene);
        this.material.setAmbient(0, 0, 0, 1);        // Sem ambiente
        this.material.setDiffuse(0, 0, 0, 1);        // Sem difusa
        this.material.setSpecular(0, 0, 0, 1);       // Sem especular
        this.material.setEmission(0.8, 0.8, 0.8, 1); // Emissiva cinza para teste
        this.material.setShininess(1);
        
        // Aplicar a textura panorâmica se existir
        if (this.texture) {
            this.material.setTexture(this.texture);
            this.material.setEmission(1, 1, 1, 1); // Branco total se tiver textura
        }

        // Material de teste (sem textura) - cor visível
        this.testMaterial = new CGFappearance(scene);
        this.testMaterial.setAmbient(0.2, 0.4, 0.8, 1);
        this.testMaterial.setDiffuse(0.2, 0.4, 0.8, 1);
        this.testMaterial.setEmission(0.3, 0.3, 0.3, 1);
    }

    display() {
        this.scene.pushMatrix();

        // Mover panorama para a posição da câmera (ilusão de infinito)
        const cameraPos = this.scene.camera.position;
        this.scene.translate(cameraPos[0], cameraPos[1], cameraPos[2]);

        // Usar material de teste se não tiver textura
        if (this.texture) {
            this.material.apply();
        } else {
            this.testMaterial.apply();
        }
        
        // Desenhar esfera com raio de 200 unidades (conforme guião)
        this.scene.scale(200, 200, 200);
        
        this.sphere.display();

        this.scene.popMatrix();
    }
}