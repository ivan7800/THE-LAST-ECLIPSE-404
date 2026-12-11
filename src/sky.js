import * as T from 'three'
export const tones = [
  // fog, zenith, horizon, stone, trim, accent
  [0x4a747a, 0x051021, 0xb7ccc5, 0x666d66, 0x634531, 0xffac54],
  [0x403438, 0x0d0e18, 0xd18c60, 0x756763, 0x9e7143, 0xffc167],
  [0xa35745, 0x120e2d, 0xffaf54, 0x68505b, 0xcd9141, 0xffbb39],
  [0xb43728, 0x510519, 0xff7931, 0x9e6146, 0x793728, 0xffce65],
  [0x173b58, 0x060413, 0xb50a2b, 0x43637d, 0xa72942, 0xff3324],
  [0x164264, 0x09052a, 0x29f8cf, 0x53498e, 0x6365af, 0x76ffda],
  [0x473035, 0x1d0c28, 0xe68843, 0x6a453b, 0xbd843e, 0xffcf73],
  [0x62323a, 0x240728, 0xe08c7e, 0x875745, 0xd9a34e, 0xffbb8a],
  [0x22284b, 0x01031b, 0x4d4fd0, 0x464570, 0x937dd2, 0x83ddff],
  [0x827469, 0x182043, 0xffdf98, 0xb3a188, 0xcfa450, 0xffedb5],
]
export function firmament(i) {
  let a = tones[i]
  return new T.Mesh(
    new T.SphereGeometry(160, 32, 18),
    new T.ShaderMaterial({
      uniforms: {
        t: { value: 0 },
        topCol: { value: new T.Color(a[1]) },
        bot: { value: new T.Color(a[2]) },
        r: { value: i === 2 ? 0.18 : i === 0 ? 0.062 : i === 3 ? 0.103 : 0.09 },
        cold: { value: i === 0 || i === 5 || i === 8 ? 1 : 0 },
      },
      depthWrite: false,
      side: T.BackSide,
      vertexShader:
        'varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec3 v;
 uniform vec3 topCol,bot;uniform float t,r,cold;
 float h(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 float n(vec2 p){vec2 b=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(h(b),h(b+vec2(1,0)),u.x),mix(h(b+vec2(0,1)),h(b+1.),u.x),u.y);}
 float f(vec2 p){float a=0.,w=.52;for(int j=0;j<5;j++){a+=w*n(p);p=mat2(1.7,-1.2,1.2,1.7)*p+3.;w*=.5;}return a;}
 void main(){vec3 d=normalize(v);float y=abs(d.y);
 vec2 p=d.xz/(y+.15)*2.1+vec2(t*.012,0.);float b=f(p);b=f(p+2.*b);
 vec3 col=mix(bot,topCol,smoothstep(-.05,.67,y+b*.22))*mix(.18,1.35,smoothstep(.22,.74,b));
 vec2 st=(d.xy/(abs(d.z)+.6)+d.xz*.08)*218.;
 col+=pow(h(floor(st)),110.)*(1.-smoothstep(.0,.48,length(fract(st)-.5)))*(.4+y)*1.8;
 float q=distance(d,normalize(vec3(.24,.34,-1.)))/r;
 vec3 flare=mix(vec3(1.,.26,.034),vec3(.62,.95,1.),cold);
 col+=flare*(.32+2.*b)*exp(-max(q-1.,0.)*2.9);
 col=mix(vec3(.002,.003,.008),col,smoothstep(.945,1.,q));
 col+=flare*3.*exp(-abs(q-1.)*39.);
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
 }`,
    }),
  )
}
export function texture(kind, random) {
  const c = document.createElement('canvas'),
    N = (c.width = c.height = 256),
    g = c.getContext('2d')
  if (kind === 'halo') {
    const f = g.createRadialGradient(128, 128, 0, 128, 128, 128)
    for (let [a, b] of [
      [0, 1],
      [0.09, 0.75],
      [0.26, 0.34],
      [0.55, 0.085],
      [1, 0],
    ])
      f.addColorStop(a, 'rgba(255,255,255,' + b + ')')
    g.fillStyle = f
    g.fillRect(0, 0, N, N)
  } else {
    g.fillStyle = '#444'
    g.fillRect(0, 0, N, N)
    for (let i = 0; i < 8; i++)
      for (let j = -1; j < 5; j++) {
        const x = j * 64 + (i % 2) * 32,
          y = i * 32
        g.fillStyle = '#eee'
        g.fillRect(x + 1, y + 1, 63, 31)
        let k = 140 + random() * 84
        g.fillStyle = 'rgb(' + k + ',' + k + ',' + k + ')'
        g.fillRect(x + 2, y + 2, 61, 29)
        for (let m = 0; m < 8; m++) {
          g.fillStyle = 'rgba(25,21,17,.08)'
          g.fillRect(x + random() * 54, y + random() * 26, random() * 12, random() * 6)
        }
      }
    const a = g.getImageData(0, 0, N, N)
    for (let i = 0; i < a.data.length; i += 4) {
      let l = (random() - 0.5) * 68
      for (let j = 0; j < 3; j++) a.data[i + j] += l
    }
    g.putImageData(a, 0, 0)
  }
  let t = new T.CanvasTexture(c)
  t.wrapS = t.wrapT = T.RepeatWrapping
  t.magFilter = T.NearestFilter
  return t
}
