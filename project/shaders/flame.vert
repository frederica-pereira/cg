#ifdef GL_ES
precision mediump float;
#endif

attribute vec3 aVertexPosition;
attribute vec3 aVertexNormal;
attribute vec2 aTextureCoord;

uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;
uniform mat4 uNMatrix;

uniform float timeFactor;
uniform float flameIntensity;
uniform float randomOffset;

varying vec2 vTextureCoord;
varying vec3 vLightWeighting;

void main() {
    // Calculate flame animation based on vertex position and time
    float time = timeFactor + randomOffset;
    
    // Create simple wave patterns for flame movement
    float wave1 = sin(time * 2.0 + aVertexPosition.x * 3.0) * 0.15;
    float wave2 = cos(time * 1.5 + aVertexPosition.y * 4.0) * 0.1;
    
    // Combine waves for flame movement
    float displacement = (wave1 + wave2) * flameIntensity;
    
    // Apply more displacement to higher vertices (flame tips)
    float heightFactor = (aVertexPosition.y + 1.0) * 0.5;
    displacement *= heightFactor * heightFactor;
    
    // Create horizontal swaying motion
    float swayX = sin(time * 1.8 + aVertexPosition.y * 2.0) * 0.12 * heightFactor * flameIntensity;
    
    // Calculate final vertex position with flame deformation
    vec3 deformedPosition = aVertexPosition;
    deformedPosition.x += swayX + displacement * 0.5;
    deformedPosition.y += displacement;
    
    // Calculate final position
    gl_Position = uPMatrix * uMVMatrix * vec4(deformedPosition, 1.0);
    
    // Pass texture coordinates
    vTextureCoord = aTextureCoord;
    
    // Simple lighting calculation
    vec3 transformedNormal = normalize((uNMatrix * vec4(aVertexNormal, 0.0)).xyz);
    float lightIntensity = max(dot(transformedNormal, normalize(vec3(0.0, 1.0, 0.0))), 0.3);
    vLightWeighting = vec3(lightIntensity * flameIntensity + 0.5);
}
