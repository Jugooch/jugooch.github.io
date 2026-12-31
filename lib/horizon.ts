const fragment = `#version 300 es
precision highp float;
uniform vec2 size,mouse;
uniform float intro,scroll,heat;
uniform float density;
out vec4 pixel;
float hash(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
vec3 palette(float e){
 vec3 c=vec3(.0196,.02353,.03137)+vec3(.28,.20,.59)*(1.-exp(-e*1.95))*smoothstep(.0,.245,e);
 c+=vec3(.68,.48,.26)*smoothstep(.22,1.16,e);
 c+=vec3(.08,.30,.12)*smoothstep(1.06,2.2,e);
 return c;
}
void main(){
 vec2 uv=vec2(gl_FragCoord.x,size.y-gl_FragCoord.y)/size;
 float radius=max(.14*size.x,.15*size.y);
 vec2 pos=(uv-vec2(.777,.49))*size/radius;
 vec2 p=mat2(.9455,.32557,-.32557,.9455)*pos;
 float r=length(p),ang=atan(p.y,p.x),x=p.x,y=p.y;

 vec3 base=vec3(.0196,.02353,.03137);
 float shade=smoothstep(.31,.68,uv.x);
 if(shade<.001){pixel=vec4(base,1.);return;}
 // Reveal the ring first, then the lens and foreground disk.
 float arc=fract((ang+1.2)/6.2831853+.5);
 float ignition=smoothstep(arc*.42,arc*.42+.16,intro);
 float build=smoothstep(.16,.94,intro);
 float rim=abs(r-1.);
 float side=1.-.48*tanh(x*1.3);
 float px=1./radius;
 float shadow=smoothstep(1.-px,1.+px,r);
 float ring=(1.35*exp(-rim*265.)+.27*exp(-rim*42.))*ignition;
 float halo=.065*exp(-rim*16.);
 float bend=abs(y)/max(.01,r);
 float gap=r-1.-.018-.041*bend*bend;
 float crescent=exp(-abs(gap)*mix(108.,43.,step(0.,-y)));
 float back=bend*(.65-.23*sin(ang))*crescent;
 float z=(y-.086*exp(-x*x*.64))/(1.+.055*x*x);
 float flow=.96;
 float disk=flow*(1.23*exp(-abs(z)*54.)+.14*exp(-abs(z)*23.)+.38*exp(-abs(z)*165.))*exp(-.2*x*x);
 float spread=smoothstep(.1,.91,intro-.044*abs(x));
 float cover=smoothstep(.008,.055,abs(z));
 float intensity=ring*(.14+.86*cover)+side*(build*(halo+back)*shadow+spread*disk);
 float warm=heat*exp(-dot((uv-mouse)*size/radius,(uv-mouse)*size/radius)*3.);
 vec3 light=palette(intensity*(1.+.21*warm));
 light+=vec3(.16,.04,0.)*warm*min(1.,intensity);
 light*=mix(.14,1.,max(shadow,smoothstep(.005,.15,intensity)));
 light=mix(light,light*vec3(1.24,1.015,.70),smoothstep(.45,1.45,intensity)*clamp(.42-.6*x,0.,1.));
 light+=cover*vec3(.84,.78,.65)*(1.-smoothstep(.0007,.0018+px,rim))*ignition;
 // Pixel-aligned stars stay fixed during pointer movement.
 float spacing=round(21.*density);
 vec2 cell=gl_FragCoord.xy/spacing;
 vec2 id=floor(cell);
 float chance=hash(id);
 vec2 delta=(floor(fract(cell)*spacing)-floor((.2+.6*vec2(hash(id+13.),hash(id+67.)))*spacing))/density;
 vec2 radial=pos/max(.001,r);
 float stretch=1.+.45*exp(-abs(r-1.4)*3.);
 float len=length(vec2(dot(delta,radial),dot(delta,vec2(-radial.y,radial.x))/stretch));
 float star=step(.89,chance)*(1.-smoothstep(.18,.98,len))*(.32+.66*hash(id+91.))*smoothstep(1.18,1.48,r);
 vec3 sky=base+star*vec3(.79,.77,1.);
 vec3 col=mix(sky,light+star*.88,smoothstep(0.,.34,intro));
 col=mix(col,base,scroll);
 col+=vec3(.95,.51,.31)*exp(-abs(y)*85.)*scroll*(1.-scroll)*2.;
 col+=vec3(.65,.33,.25)*exp(-(1.-uv.y)*105.)*scroll*scroll;
 pixel=vec4(mix(base,col,shade),1.);
}`;

const vertex = `#version 300 es
void main() {
  gl_Position=vec4(float((gl_VertexID<<1)&2)*2.-1.,float(gl_VertexID&2)*2.-1.,0.,1.);
}`;

export function animate(canvas: HTMLCanvasElement, first: boolean) {
  const hero = canvas.parentElement!;
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const program = gl.createProgram()!;
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]] as const) {
    const shader = gl.createShader(type)!;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return;
  }
  gl.useProgram(program);
  const uniforms = Object.fromEntries(
    ['size', 'mouse', 'heat', 'scroll', 'intro', 'density'].map(key => [key, gl.getUniformLocation(program, key)])
  );

  // Don't black out an already visible poster on slow connections or replay on resize.
  const start = performance.now();
  const intro = first && scrollY === 0 && getComputedStyle(hero, '::before').opacity === '1';
  let visible = true;
  let frame = 0;
  let last = start;
  let x = .78, y = .49, tx = x, ty = y, heat = 0, target = 0;
  const events = new AbortController();
  const { signal } = events;

  function request() {
    if (!frame && visible && !document.hidden && !signal.aborted) frame = requestAnimationFrame(draw);
  }

  function draw(now: number) {
    frame = 0;
    if (!visible || document.hidden || signal.aborted) return;
    const elapsed = now - last;
    if (elapsed < 30) return request();
    last = now;
    const blend = 1 - Math.exp(-Math.min(50, elapsed) / 135);
    x += (tx - x) * blend;
    y += (ty - y) * blend;
    heat += (target - heat) * blend;
    const progress = Math.min(1, Math.max(0, scrollY / (hero.clientHeight * .78)));
    const opening = intro ? Math.min(1, (now - start) / 2500) : 1;
    gl!.uniform2f(uniforms.mouse, x, y);
    gl!.uniform1f(uniforms.heat, heat);
    gl!.uniform1f(uniforms.scroll, progress * progress * (3 - 2 * progress));
    gl!.uniform1f(uniforms.intro, opening);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    if (canvas.hidden) canvas.hidden = false;
    // No clock-driven motion after the reveal. Resume only for input or layout changes.
    const settling = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(target - heat) > .002;
    if (progress < 1 && (opening < 1 || settling)) request();
  }

  const resize = new ResizeObserver(() => {
    const w = hero.clientWidth, h = hero.clientHeight;
    if (!w || !h) return;
    const density = Math.min(devicePixelRatio, 2, 2880 / w, Math.sqrt(4150000 / (w * h)));
    canvas.width = Math.round(w * density);
    canvas.height = Math.round(h * density);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uniforms.size, canvas.width, canvas.height);
    gl.uniform1f(uniforms.density, density);
    request();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    request();
  });
  resize.observe(hero);
  observer.observe(hero);
  hero.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    const rect = hero.getBoundingClientRect();
    tx = (e.clientX - rect.left) / rect.width;
    ty = (e.clientY - rect.top) / rect.height;
    target = 1;
    request();
  }, { signal });
  hero.addEventListener('pointerleave', () => { target = 0; request(); }, { signal });
  window.addEventListener('scroll', request, { passive: true, signal });
  document.addEventListener('visibilitychange', request, { signal });
  function dispose() {
    events.abort();
    cancelAnimationFrame(frame);
    observer.disconnect();
    resize.disconnect();
    canvas.hidden = true;
    gl!.deleteProgram(program);
  }
  canvas.addEventListener('webglcontextlost', dispose, { signal });
  return dispose;
}
