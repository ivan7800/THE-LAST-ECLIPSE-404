import * as T from 'three'
export function atmosphere(index, accent, rand) {
  const phase = { value: 0 },
    amount = { value: 0 },
    tint = { value: new T.Color(accent) },
    tide = { value: 0 }
  // Six samples of a drifting density field between the camera and opaque stone.
  function shade(shader) {
    Object.assign(shader.uniforms, { hazeTime: phase, hazePower: amount, hazeLight: tint })
    shader.fragmentShader =
      'uniform float hazeTime,hazePower;uniform vec3 hazeLight;\n' +
      shader.fragmentShader.replace(
        '#include <fog_fragment>',
        `
 #include <fog_fragment>
 if(hazePower>0.0){
 vec3 ray=-vViewPosition * mat3(viewMatrix);
 float len=length(ray), density=0.,shaft=0.;
 for(int i=0;i<6;i++){
 vec3 p=cameraPosition+ray*((float(i)+.5)/6.);
 float h=p.y-smoothstep(42.5,47.5,-p.z)*2.-smoothstep(27.5,32.5,p.z)*3.;
 float drift=.33*sin(.55*p.x+hazeTime)+.39*sin(.36*p.z-.72*hazeTime+p.x*.18);
 float d=exp(-abs(h-.64-drift)*1.6);
 density+=d;
 float slit=abs(fract((p.x+p.y*.47+p.z*.21)*.19)-.5);
 shaft+=d*(1.-smoothstep(.02,.13,slit));
 }
 float m=hazePower*smoothstep(2.,21.,len);
 gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.67,.73,.81),min(.32,density*.086*m))+hazeLight*shaft*.08*m;
 }`,
      )
  }
  function sea(shader) {
    Object.assign(shader.uniforms, { tidePower: tide, tideClock: phase, seaSky: tint })
    shader.fragmentShader =
      'uniform float tidePower,tideClock;uniform vec3 seaSky;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
 if(tidePower>0.){
 vec3 I=normalize(-vViewPosition * mat3(viewMatrix));
 vec3 P=cameraPosition-vViewPosition * mat3(viewMatrix);
 float swell=sin(P.x*1.14+P.z*.64+tideClock*1.18)+.37*sin(P.z*3.13-tideClock);
 float chop=sin(P.z*4.8+swell+P.x*.53-tideClock*2.)+.54*cos(P.z*8.21+P.x*.83+tideClock);
 vec3 N=normalize(vec3(.045*swell,1.,.092*chop));
 vec3 R=reflect(I,N);
 float edge=pow(1.-clamp(-dot(N,I),0.,1.),3.);
 float ring=distance(R,normalize(vec3(.24,.34,-1.)));
 vec3 reflection=seaSky*(.13+.65*edge)*mix(1.,.22,smoothstep(.03,.65,R.y));
 reflection*=smoothstep(.067,.093,ring);
 reflection+=vec3(.76,.97,1.)*exp(-abs(ring-.09)*35.)*1.7;
 outgoingLight=mix(outgoingLight,reflection,tidePower*(.37+.53*edge));
 }
 #include <opaque_fragment>`,
      )
  }
  const rain = [0, 3, 5].includes(index),
    fall = rain ? 8 : 1.04,
    pos = []
  for (let j = 0; j < 800; j++) {
    const x = rand() * 32 - 16,
      y = rand() * 14,
      z = rand() * 32 - 16
    pos.push(x, y, z, x, y, z)
  }
  const geo = new T.BufferGeometry()
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3))
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { clock: phase, colour: { value: new T.Color(rain ? 0x90b5d1 : accent) } },
    vertexShader: `uniform float clock;varying float fade;
 void main(){
 vec3 p=position;
 float speed=${fall.toFixed(2)};float a=mod(float(gl_VertexID),2.);
 p.y=mod(p.y-clock*speed,14.);
 p.x+=sin(p.y*.35+p.z+clock)*.42+clock*.61;
 p.xz=mod(p.xz-cameraPosition.xz+16.,32.)-16.;
 fade=(1.-smoothstep(9.,15.,length(p.xz)))*smoothstep(0.,2.,length(p.xz));
 p.xz+=cameraPosition.xz;p.y+=cameraPosition.y-3.;
 p+=a*vec3(.026,${rain ? '-.34' : '.043'},.013);
 gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
 }`,
    fragmentShader: `varying float fade;uniform vec3 colour;void main(){gl_FragColor=vec4(colour,fade*.49);
 #include <colorspace_fragment>
 }`,
  })
  const streaks = new T.LineSegments(geo, material)
  streaks.frustumCulled = false
  function update(s, t, o) {
    phase.value = t
    tide.value = o.quality >= 2 ? o.effects / 100 : 0
    amount.value = o.quality >= 3 ? ((o.mist * o.effects) / 10000) * (s.eye ? 0.22 : 1) : 0
    streaks.visible = !o.still && s.y > 0 && !s.inside && o.effects > 0 && o.quality >= 2
    geo.setDrawRange(0, 2 * Math.round(([0, 0, 180, 450, 800][o.quality] * o.effects) / 100))
  }
  return { shade, sea, streaks, update }
}
