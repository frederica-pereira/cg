attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform sampler2D uSampler2; // Water height map
uniform float timeFactor;
uniform float scaleFactor; // Add this uniform

varying vec2 vTextureCoord;

void main() {
    // Use scaleFactor to control animation speed
    float animationSpeed = scaleFactor * 0.05;
    
    // Create moving texture coordinates for the heightmap
    vec2 movingTexCoords = vec2(
        aTextureCoord.s + 0.01 * sin(timeFactor * animationSpeed),
        aTextureCoord.t + 0.01 * cos(timeFactor * animationSpeed)
    );
    
    // Get height from the heightmap
    vec4 heightColor = texture2D(uSampler2, movingTexCoords);
    float height = heightColor.b * 0.2; // Height remains constant
    
    // Create offset based on height and normal
    vec3 offset = aVertexNormal * height * 0.3;
    
    // Apply offset to vertex position
    vec3 position = aVertexPosition + offset;
    
    // Calculate final position
    gl_Position = uPMatrix * uMVMatrix * vec4(position, 1.0);
    
    // Pass animated texture coordinates to fragment shader
    // Also use scaleFactor for animation speed here
    vTextureCoord = vec2(
        aTextureCoord.s + 0.005 * sin(timeFactor * animationSpeed + aTextureCoord.t * 5.0),
        aTextureCoord.t + 0.005 * cos(timeFactor * animationSpeed + aTextureCoord.s * 5.0)
    );
}