precision highp float;

uniform float uTime;
uniform float uPulse;
uniform vec2 uMouse;
uniform vec3 uResolution;
uniform vec2 uPulsePos;
uniform vec2 uScale;

uniform sampler2D uNoiseTex;

void main() {
    vec2 uv = gl_FragCoord.xy / uResolution.xy;

    float screenAspect = uResolution.x / uResolution.y;

    // Assuming square noise texture
    vec2 texUV = uv * vec2(screenAspect, 1.0);
    texUV *= 3.0;
    texUV += uTime * 0.1;

    texUV = fract(texUV);

    vec2 texel = 1.0 / uResolution.xy;

    float n = texture2D(uNoiseTex, texUV).r;
    float nx = texture2D(uNoiseTex, fract(texUV + vec2(texel.x, 0.0))).r;
    float ny = texture2D(uNoiseTex, fract(texUV + vec2(0.0, texel.y))).r;

    float e = 0.3;
    vec3 color = vec3(0.3);

    float t = uTime * 0.3;

    if (distance(uMouse, gl_FragCoord.xy) > 250.0) {
        e = abs(sin(t) * e);
    }
    else {
        color = vec3(abs(sin(t)), abs(cos(t)), 0.0) * 0.3;
    }

    float o = step(e, n);

    float edge = abs(o - step(e, nx)) + abs(o - step(e, ny));

    gl_FragColor = vec4(color * edge, 1.0);
}
