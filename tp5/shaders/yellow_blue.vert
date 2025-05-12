attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

// Create varying to pass position to fragment shader
varying vec4 vPosition;

void main() {
    // Calculate position in clip space
    gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
    
    // Pass the position to the fragment shader for coloring
    vPosition = gl_Position;
}