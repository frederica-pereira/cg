attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform float timeFactor;
uniform float scaleFactor;  // Make sure this uniform is declared

varying vec2 vTextureCoord;

void main() {
    // Create sine wave motion on X axis based on time and scaleFactor
    vec3 offset = vec3(0.0, 0.0, 0.0);
    
    // Use scaleFactor to control the amplitude of the sine wave
    // Multiply by a small constant (like 0.01) to make the effect reasonable
    offset.x = sin(timeFactor) * scaleFactor * 0.01;
    
    // Apply offset to vertex position
    vec3 position = aVertexPosition + offset;
    
    // Calculate final position
    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
    
    // Pass texture coordinates to fragment shader
    vTextureCoord = aTextureCoord;
}