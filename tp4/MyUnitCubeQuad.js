import {CGFobject} from '../lib/CGF.js';
import { MyQuad } from './MyQuad.js';

export class MyUnitCubeQuad extends CGFobject {
    constructor(scene, topTexture, frontTexture, rightTexture, backTexture, leftTexture, bottomTexture) {
        super(scene);
        
        // Store the textures for each face (optional parameters)
        this.textures = {
            top: topTexture,        // +Y
            front: frontTexture,    // +Z  
            right: rightTexture,    // +X
            back: backTexture,      // -Z
            left: leftTexture,      // -X
            bottom: bottomTexture   // -Y
        };

        // One quad instance to be reused for all faces
        this.quad = new MyQuad(scene);
    }

    display() {
        // Top face (+Y)
        this.scene.pushMatrix();
        this.scene.translate(0, 0.5, 0);
        this.scene.rotate(-Math.PI / 2, 1, 0, 0);
        if (this.textures.top) {
            this.textures.top.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();

        // Front face (+Z)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, 0.5);
        if (this.textures.front) {
            this.textures.front.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();

        // Right face (+X)
        this.scene.pushMatrix();
        this.scene.translate(0.5, 0, 0);
        this.scene.rotate(Math.PI / 2, 0, 1, 0);
        if (this.textures.right) {
            this.textures.right.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();

        // Back face (-Z)
        this.scene.pushMatrix();
        this.scene.translate(0, 0, -0.5);
        this.scene.rotate(Math.PI, 0, 1, 0);
        if (this.textures.back) {
            this.textures.back.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();

        // Left face (-X)
        this.scene.pushMatrix();
        this.scene.translate(-0.5, 0, 0);
        this.scene.rotate(-Math.PI / 2, 0, 1, 0);
        if (this.textures.left) {
            this.textures.left.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();

        // Bottom face (-Y)
        this.scene.pushMatrix();
        this.scene.translate(0, -0.5, 0);
        this.scene.rotate(Math.PI / 2, 1, 0, 0);
        if (this.textures.bottom) {
            this.textures.bottom.bind();
            this.scene.gl.texParameteri(this.scene.gl.TEXTURE_2D, this.scene.gl.TEXTURE_MAG_FILTER, this.scene.gl.NEAREST);
        }
        this.quad.display();
        this.scene.popMatrix();
    }
}