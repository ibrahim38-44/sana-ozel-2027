"use strict";
/* Original, procedural 3D Christmas keepsake chest. No imported game assets. */
const Chest=(()=>{
  const PI=Math.PI, TAU=2*PI, W=1.48,D=.87,H=1.03, C=.105;
  const mesh=[];
  const mat={
    red:{lo:[28,4,13],mid:[92,17,38],hi:[175,51,68],spec:.07},
    redDark:{lo:[23,4,12],mid:[65,12,29],hi:[119,32,45],spec:.05},
    gold:{lo:[71,37,12],mid:[172,112,40],hi:[255,223,154],spec:.29},
    goldDark:{lo:[54,29,7],mid:[126,76,23],hi:[220,180,100],spec:.32},
    cream:{lo:[136,81,29],mid:[241,200,109],hi:[255,248,211],spec:.32},
    inner:{lo:[12,3,11],mid:[52,12,27],hi:[109,36,53],spec:.02},
    dark:{lo:[12,7,9],mid:[41,19,21],hi:[91,47,36],spec:.08}
  };
  const p=(x,y,z)=>[x,y,z];
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
  function f(v,m,group="body",stroke=false){mesh.push({v,m,group,stroke})}
  function ring(w,d,y,c=C){return [[-w+c,y,d],[w-c,y,d],[w,y,d-c],[w,y,-d+c],[w-c,y,-d],[-w+c,y,-d],[-w,y,-d+c],[-w,y,d-c]]}
  function band(w,d,y0,y1,m,group="body",c=C){let a=ring(w,d,y0,c),b=ring(w,d,y1,c);for(let i=0;i<8;i++){let j=(i+1)%8;f([a[i],a[j],b[j],b[i]],m,group)}}
  function ringTop(w1,d1,w2,d2,y,m,group="body"){let a=ring(w1,d1,y),b=ring(w2,d2,y,.065);for(let i=0;i<8;i++){let j=(i+1)%8;f([a[i],a[j],b[j],b[i]],m,group)}}
  function rect(x0,x1,y0,y1,z,m,group="body"){f([p(x0,y0,z),p(x1,y0,z),p(x1,y1,z),p(x0,y1,z)],m,group)}
  function sideRect(z0,z1,y0,y1,x,m,group="body"){f([p(x,y0,z0),p(x,y0,z1),p(x,y1,z1),p(x,y1,z0)],m,group)}
  function circleFront(x,y,z,r,m,group="body",n=36){let a=[];for(let i=0;i<n;i++){let t=i*TAU/n;a.push(p(x+r*Math.cos(t),y+r*Math.sin(t),z))}f(a,m,group)}
  function stroke(v,m,width=.017,group="body"){mesh.push({v,m,group,line:width})}
  // The chamfered velvet lacquer body, brass frame, recessed burgundy panels.
  band(W,D,.02,H-.01,"red"); band(W+.035,D+.035,.025,.15,"goldDark");band(W+.052,D+.048,.055,.12,"gold");
  band(W+.048,D+.047,H-.145,H,"gold");band(W+.024,D+.023,H-.165,H-.135,"goldDark");
  ringTop(W+.045,D+.045,W-.13,D-.13,H,"gold");band(W-.13,D-.13,.18,H,"inner");
  f(ring(W-.13,D-.13,.18,.065),"inner");
  f(ring(W,D,.02),"redDark");
  // Front/back richly layered raised rectangular filigree panels.
  for(const side of [-1,1]){
    const z=side*(D+.006);
    rect(-W+.18,W-.18,.20,H-.20,z,"redDark");
    rect(-W+.21,W-.21,.23,H-.23,z+side*.008,"red");
    for(const x of [-1,1]){
      rect(x*.99-.105,x*.99+.105,.14,H-.12,z+side*.020,"goldDark");
      rect(x*.99-.074,x*.99+.074,.15,H-.135,z+side*.026,"gold");
      for(const y of [.24,.46,.67,.83]){
        circleFront(x*.99,y,z+side*.036,.035,"goldDark","body",14);
        circleFront(x*.99,y+.004,z+side*.044,.024,"cream","body",12);
      }
      // embossed flourishes beside the lock, flowing from a diamond.
      let arr=[];for(let j=0;j<=24;j++){let t=j/24;arr.push(p(x*(.24+.54*t),.50+.14*Math.sin(t*PI*2)*Math.sin(t*PI),z+side*.022))}
      stroke(arr,"goldDark",.021);
      stroke(arr.map(a=>[a[0],1.03-a[1],a[2]+side*.003]),"gold",.012);
      for(const y of [.33,.69]){let xx=x*.62;f([p(xx-.046,y,z+side*.025),p(xx,y+.043,z+side*.025),p(xx+.046,y,z+side*.025),p(xx,y-.043,z+side*.025)],"goldDark")}
    }
    for(let x of [-1.31,1.31])for(let y of [.235,.795])circleFront(x,y,z+side*.015,.039,"gold","body",14);
  }
  // Metal corner guards and tiny corner studs on side panels.
  for(let x of [-W,W]){
    let s=Math.sign(x);
    sideRect(-D+.15,D-.15,.20,H-.20,x+s*.009,"redDark");
    sideRect(-D+.19,D-.19,.235,H-.235,x+s*.018,"red");
    for(let z of [-.63,.63]){
      sideRect(z-.065,z+.065,.13,H-.12,x+s*.026,"gold");
      for(let y of [.23,.78]){let a=[];for(let j=0;j<12;j++){let t=j*TAU/12;a.push(p(x+s*.042,y+Math.sin(t)*.029,z+Math.cos(t)*.029))}f(a,"cream")}
    }
    // handles hanging off the side
    sideRect(-.29,.29,.60,.72,x+s*.032,"goldDark");
    let oval=[];for(let j=0;j<=36;j++){let t=j*TAU/36;oval.push(p(x+s*.063,.54+.17*Math.sin(t),.27*Math.cos(t)))}
    stroke(oval,"goldDark",.071);stroke(oval.map(a=>[a[0]+s*.012,a[1]+.007,a[2]]),"gold",.043);
  }
  // Raised central snowflake lock and clasp with a jewel-like center.
  const z=D+.05;
  rect(-.15,.15,.49,H+.02,z,"goldDark");
  rect(-.105,.105,.52,H+.02,z+.015,"gold");
  circleFront(0,.58,z+.026,.244,"goldDark");
  circleFront(0,.58,z+.040,.216,"gold");
  circleFront(0,.58,z+.056,.176,"redDark");
  for(let i=0;i<6;i++){
    let a=i*PI/3, pt=(r,ang=a)=>p(r*Math.cos(ang),.58+r*Math.sin(ang),z+.07);
    stroke([pt(.02),pt(.147)],"cream",.019);
    stroke([pt(.102),pt(.146,a-.30)],"cream",.017);
    stroke([pt(.102),pt(.146,a+.30)],"cream",.017);
  }
  circleFront(0,.58,z+.082,.039,"cream","body",20);
  // Arched hinge-mounted lid. Curve is rounded with multiple bands.
  const lw=W+.035,ld=D+.042,rise=.61, seg=20;
  const lip=(x,a,extra=0)=>p(x,H+(rise+extra)*Math.sin(a), (ld+extra)*Math.cos(a));
  for(let i=0;i<seg;i++){
    let a=i*PI/seg,b=(i+1)*PI/seg;
    f([lip(-lw,a),lip(lw,a),lip(lw,b),lip(-lw,b)],"red","lid");
    for(let x of [-lw+.095,-1.03,1.03,lw-.095]){
      const width=Math.abs(x)>1.2?.095:.175;
      f([lip(x-width/2,a,.019),lip(x+width/2,a,.019),lip(x+width/2,b,.019),lip(x-width/2,b,.019)],"gold","lid");
    }
  }
  // Rounded cap end-panels with gold arched rim.
  for(let side of [-1,1]){
    let x=side*lw, outer=[],inner=[];
    for(let i=0;i<=seg;i++){let a=i*PI/seg;outer.push(lip(x,a));inner.push(p(x+side*.01,H+.025+(rise-.105)*Math.sin(a),(ld-.095)*Math.cos(a)))}
    f(outer,"goldDark","lid");f(inner,"redDark","lid");
    for(let i=0;i<seg;i++)f([outer[i],outer[i+1],inner[i+1],inner[i]],"gold","lid");
    stroke([p(x+side*.018,H+.12,-.50),p(x+side*.018,H+.34,0),p(x+side*.018,H+.12,.50)],"goldDark",.024,"lid");
  }
  // Lid underside and front/back lip trim, as well as its matching latch.
  f([p(-lw,H+.005,-ld),p(lw,H+.005,-ld),p(lw,H+.005,ld),p(-lw,H+.005,ld)],"inner","lid");
  for(let s of [-1,1]){
    rect(-lw,lw,H-.015,H+.075,s*(ld+.013),"goldDark","lid");
    rect(-lw,lw,H+.005,H+.053,s*(ld+.021),"gold","lid");
    for(let x of [-1.03,1.03])rect(x-.09,x+.09,H+.03,H+.19,s*(ld+.023),"gold","lid");
  }
  rect(-.13,.13,H-.025,H+.16,ld+.039,"gold","lid");
  circleFront(0,H+.09,ld+.048,.041,"cream","lid",16);

  function transform(v,angle,tilt,lid){
    let [x,y,z]=v;
    if(lid){let yy=y-H,zz=z+ld,c=Math.cos(lid),s=Math.sin(lid);y=H+yy*c+zz*s;z=-ld+zz*c-yy*s;}
    let c=Math.cos(angle),s=Math.sin(angle),X=x*c-z*s,Z=x*s+z*c;
    let ct=Math.cos(tilt),st=Math.sin(tilt);return [X,y*ct-Z*st,y*st+Z*ct];
  }
  function norm(v){if(v.length<3)return[0,0,1];let a=v[0],b=v[1],c=v[2],u=b.map((x,i)=>x-a[i]),w=c.map((x,i)=>x-a[i]);let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]],l=Math.hypot(...n)||1;return n.map(x=>x/l)}
  const rgb=a=>"rgb("+a.map(x=>Math.round(clamp(x,0,255))).join(",")+")";
  function col(m,q){let a=q<.5?m.lo:m.mid,b=q<.5?m.mid:m.hi,t=q<.5?q*2:(q-.5)*2;return rgb(a.map((x,i)=>x+(b[i]-x)*t))}
  function drawCanvas(ctx,cx,cy,scale,angle,lid=0,opacity=1,tilt=.29){
    let rendered=mesh.map((e,i)=>{
      let v=e.v.map(v=>transform(v,angle,tilt,e.group==="lid"?lid:0));let depth=v.reduce((a,b)=>a+b[2],0)/v.length;
      // Keep all overlays on the same panel in physical layer order. This prevents
      // a wide panel's average depth from incorrectly hiding its far-side rivets.
      let xx=e.v.map(p=>p[0]),zz=e.v.map(p=>p[2]),spread=a=>Math.max(...a)-Math.min(...a);
      let x=xx.reduce((a,b)=>a+b,0)/xx.length,z=zz.reduce((a,b)=>a+b,0)/zz.length;
      if(e.group==="body"){
        if(spread(zz)<.00001&&Math.abs(z)>=D-.002)depth=transform([0,.52,z],angle,tilt,0)[2];
        else if(spread(xx)<.00001&&Math.abs(x)>=W-.002)depth=transform([x,.52,0],angle,tilt,0)[2];
      }else if(e.group==="lid"){
        if(spread(xx)<.00001&&Math.abs(x)>=lw-.009)depth=transform([x,H+.27,0],angle,tilt,lid)[2];
        else {let y=e.v.reduce((a,b)=>a+b[1],0)/e.v.length;depth=transform([0,y,z],angle,tilt,lid)[2]}
      }
      return {e,v,depth,i};
    }).sort((a,b)=>a.depth-b.depth||a.i-b.i);
    const project=a=>{let k=9/(9-a[2]);return[cx+a[0]*scale*k,cy-a[1]*scale*k]};
    ctx.save();ctx.globalAlpha=opacity;
    ctx.lineJoin="round";ctx.lineCap="round";
    for(let {e,v,depth} of rendered){
      let points=v.map(project),m=mat[e.m];
      if(e.line){ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.lineWidth=Math.max(.6,e.line*scale*9/(9-depth));ctx.strokeStyle=col(m,.8);ctx.stroke();continue;}
      let n=norm(v);if(n[2]<0)n=n.map(x=>-x);
      let lighting=clamp(.48+(-n[0]*.25+n[1]*.40+n[2]*.34),.24,.94);
      let minX=Math.min(...points.map(p=>p[0])),maxX=Math.max(...points.map(p=>p[0])),minY=Math.min(...points.map(p=>p[1])),maxY=Math.max(...points.map(p=>p[1]));
      if(maxX-minX<.01 && maxY-minY<.01)continue;
      let gradient=ctx.createLinearGradient(minX,minY,maxX,maxY||minY+.01);
      gradient.addColorStop(0,col(m,clamp(lighting+.21)));
      gradient.addColorStop(.37,col(m,clamp(lighting+m.spec)));
      gradient.addColorStop(.50,col(m,clamp(lighting-(e.m.includes("gold")?.09:.02))));
      gradient.addColorStop(.74,col(m,clamp(lighting+(e.m.includes("gold")?.08:.01))));
      gradient.addColorStop(1,col(m,clamp(lighting-.22)));
      ctx.beginPath();points.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fillStyle=gradient;ctx.fill();
      ctx.strokeStyle=col(m,clamp(lighting-.23));ctx.lineWidth=Math.max(.28,scale*.0025);if(e.m!=="red"||e.group!=="lid")ctx.stroke();
    }
    ctx.restore();
  }

  // Three-dimensional gold embroidery on the curved lid, and individual ornamental leaves.
  function flakeOnLid(a0){
    let fp=(u,v)=>lip(u,a0+v,.033);
    for(let j=0;j<6;j++){let a=j*PI/3,at=(r,d=0)=>fp(r*Math.cos(a+d),r*Math.sin(a+d)*1.15);stroke([at(.015),at(.36)],"cream",.013,"lid");stroke([at(.235),at(.33,-.28)],"gold",.012,"lid");stroke([at(.235),at(.33,.28)],"gold",.012,"lid");}
    for(let side of [-1,1]){
      const curve=t=>fp(side*(.29+.57*t),.20*Math.sin(t*PI*1.35)-.015*t);
      let pts=[];for(let k=0;k<=30;k++)pts.push(curve(k/30));stroke(pts,"gold",.014,"lid");
      for(let j=0;j<5;j++){
        let t=.17+j*.165,a=curve(t),x=side*(.29+.57*t),v=.20*Math.sin(t*PI*1.35)-.015*t;
        for(let k of [-1,1])f([fp(x,v),fp(x+side*.045,v+k*.085),fp(x+side*.13,v+k*.127),fp(x+side*.11,v+k*.028)],"gold","lid");
      }
    }
  }
  flakeOnLid(.79);flakeOnLid(PI-.79);
  for(let side of [-1,1]){
    let z=side*(D+.042);
    for(let lr of [-1,1]){
      let pts=[];for(let j=0;j<=30;j++){let t=j/30;pts.push(p(lr*(.27+.57*t),.38+.29*Math.sin(t*1.55),z))}
      stroke(pts,"gold",.012);
      for(let j=0;j<5;j++){
        let t=.12+j*.17,x=lr*(.27+.57*t),y=.38+.29*Math.sin(t*1.55);
        for(let k of [-1,1])f([p(x,y,z),p(x+lr*.043,y+k*.075,z),p(x+lr*.12,y+k*.09,z),p(x+lr*.086,y+k*.021,z)],"gold","body");
      }
    }
  }
  // Use real WebGL depth buffering instead of painter sorting where supported.
  let gpu=null,failed=false;
  const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=a=>{let d=Math.hypot(...a)||1;return a.map(v=>v/d)};
  function initGPU(){
    if(failed||gpu)return gpu;
    try{
      let c=document.createElement("canvas"), gl=c.getContext("webgl",{alpha:true,antialias:true,preserveDrawingBuffer:true,premultipliedAlpha:false});
      if(!gl){failed=true;return null;}
      const V=`attribute vec3 aP;attribute vec3 aN;attribute vec3 aC;attribute float aM;attribute float aL;
      uniform float uAngle,uTilt,uLid,uSX,uSY;varying vec3 vN,vC,vP,vLocal;varying float vM;
      vec3 turn(vec3 q,float a){return vec3(q.x,q.y*cos(a)+q.z*sin(a),q.z*cos(a)-q.y*sin(a));}
      vec3 cam(vec3 q){vec3 r=vec3(q.x*cos(uAngle)-q.z*sin(uAngle),q.y,q.x*sin(uAngle)+q.z*cos(uAngle));return vec3(r.x,r.y*cos(uTilt)-r.z*sin(uTilt),r.y*sin(uTilt)+r.z*cos(uTilt));}
      void main(){vec3 q=aP,n=aN; if(aL>0.5){q.y-=1.03;q.z+=0.912;q=turn(q,uLid);q.y+=1.03;q.z-=0.912;n=turn(n,uLid);}
      q=cam(q);vN=cam(n);vP=q;vLocal=aP;vM=aM;vC=aC;float w=1.0-q.z/9.0;gl_Position=vec4(q.x*uSX,q.y*uSY-0.56*w,-q.z*0.09,w);}`;
      const F=`precision mediump float;varying vec3 vN,vC,vP,vLocal;varying float vM;
      float hash(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
      void main(){vec3 n=normalize(vN);if(n.z<0.0)n=-n;vec3 l=normalize(vec3(-0.65,0.85,1.25)),v=normalize(vec3(0.,0.,9.)-vP),h=normalize(l+v);
      float diff=max(dot(n,l),0.0),rim=pow(1.0-max(dot(n,v),0.0),2.0),spec=pow(max(dot(n,h),0.0),mix(16.0,46.0,vM));
      float noise=hash(floor(vLocal*380.0));float broad=sin(vLocal.x*104.0+sin(vLocal.y*56.0+vLocal.z*72.0)*1.4);
      float nap=mix(0.88,1.13,noise)+broad*0.035;
      vec3 col=vC*(0.32+0.86*diff)*mix(nap,1.0,vM);
      col+=vec3(0.16,0.20,0.31)*rim*mix(.26,.42,vM);
      float band=pow(max(0.0,cos((n.x*.65+n.y*.9+n.z*.3)*13.0)),14.0);
      col+=vec3(1.0,.80,.48)*(spec*mix(.20,.92,vM)+band*vM*.12);
      col+=vec3(.18,.10,.035)*vM*diff;gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);}`;
      function sh(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s}
      let prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,V));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(prog));gl.useProgram(prog);
      let arr=[];
      function tri(a,b,c,e){let m=mat[e.m],n=norm([a,b,c]),metal=e.m==="gold"||e.m==="goldDark"||e.m==="cream"?1:0;
        // Deep velvet red and warm antique brass.
        let base=e.m==="red"?[.46,.055,.105]:e.m==="redDark"?[.29,.025,.054]:e.m==="inner"?[.13,.020,.044]:m.mid.map(x=>x/255);
        for(let v of [a,b,c])arr.push(...v,...n,...base,metal,e.group==="lid"?1:0);
      }
      for(let e of mesh){
        if(e.line){
          for(let j=0;j<e.v.length-1;j++){
            let a=e.v[j],b=e.v[j+1],u=unit(b.map((x,i)=>x-a[i])),ref=Math.abs(u[2])>.85?[0,1,0]:[0,0,1],n1=unit(cross(u,ref)),n2=unit(cross(u,n1)),rr=e.line*.52;
            let pt=(v,t)=>v.map((x,i)=>x+rr*(n1[i]*Math.cos(t)+n2[i]*Math.sin(t)));
            for(let k=0;k<6;k++){let m=k*TAU/6,n=(k+1)*TAU/6;let aa=pt(a,m),ab=pt(a,n),ba=pt(b,m),bb=pt(b,n);tri(aa,ba,bb,e);tri(aa,bb,ab,e);}
          }
        }else{for(let j=1;j<e.v.length-1;j++)tri(e.v[0],e.v[j],e.v[j+1],e)}
      }
      let buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(arr),gl.STATIC_DRAW);
      let attrs=[["aP",3,0],["aN",3,3],["aC",3,6],["aM",1,9],["aL",1,10]];
      for(let [name,size,offset] of attrs){let a=gl.getAttribLocation(prog,name);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,size,gl.FLOAT,false,44,offset*4);}
      let un={};for(let name of ["uAngle","uTilt","uLid","uSX","uSY"])un[name]=gl.getUniformLocation(prog,name);
      gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.clearColor(0,0,0,0);
      gpu={c,gl,prog,un,count:arr.length/11};return gpu;
    }catch(e){failed=true;console.warn("3D fallback:",e.message);return null}
  }
  function draw(ctx,cx,cy,scale,angle,lid=0,opacity=1,tilt=.29){
    const g=initGPU();if(!g){drawCanvas(ctx,cx,cy,scale,angle,lid,opacity,tilt);return}
    const {c,gl,prog,un,count}=g;if(gl.isContextLost()){drawCanvas(ctx,cx,cy,scale,angle,lid,opacity,tilt);return}
    const w=Math.ceil(scale*4.8),h=Math.ceil(scale*4.45),dpr=Math.min(1.55,devicePixelRatio||1);
    let pxW=Math.ceil(w*dpr),pxH=Math.ceil(h*dpr);
    if(c.width!==pxW||c.height!==pxH){c.width=pxW;c.height=pxH;}
    gl.viewport(0,0,c.width,c.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(un.uAngle,angle);gl.uniform1f(un.uTilt,tilt);gl.uniform1f(un.uLid,lid);
    gl.uniform1f(un.uSX,scale*2/w);gl.uniform1f(un.uSY,scale*2/h);gl.drawArrays(gl.TRIANGLES,0,count);
    ctx.save();ctx.globalAlpha=opacity;ctx.drawImage(c,cx-w/2,cy-h*.78,w,h);ctx.restore();
  }
  return {draw};
})();
