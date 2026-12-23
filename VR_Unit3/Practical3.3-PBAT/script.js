let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowman, rocket, cloud, smoke, tree, coin, camera;
let rockets = [];
let snowmen = [];
let clouda = [];
let cloudb = [];
let smokes = [];
let trees = [];
let coins = [];
let time = 0;
let collected = 0;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");


  for(let r = -4; r < 5; r++){
    for(let c = 8; c < 14; c++){
      let rocket = new Rocket(r*5, 0, c*5);
      rockets.push(rocket);
      let smoke = new Smoke(r*5, 0, c*5);
      smokes.push(smoke);

      box = document.createElement("a-box");
      box.setAttribute("position", {x:r*5, y:0, z:c*5});
      box.setAttribute("height", "2");
      box.setAttribute("width", "2");
      box.setAttribute("depth", "2");
      box.setAttribute("src", "stonebricks.jpg");
      scene.append(box);

      box2 = document.createElement("a-box");
      box2.setAttribute("position", {x:r*5, y:1.5, z:c*5});
      box2.setAttribute("height", "1.5");
      box2.setAttribute("width", "1.5");
      box2.setAttribute("depth", "1.5");
      box2.setAttribute("src", "fallout.jpg");
      box2.setAttribute("color", "grey");
      scene.append(box2);

      platform1 = document.createElement("a-box");
      platform1.setAttribute("position", {x:r*5, y:0, z:c*5});
      platform1.setAttribute("height", "0.5");
      platform1.setAttribute("width", "5");
      platform1.setAttribute("depth", "5");
      platform1.setAttribute("src", "stonebricks.jpg");
      scene.append(platform1);

      platform2 = document.createElement("a-box");
      platform2.setAttribute("position", {x:r*5, y:0, z:c*5});
      platform2.setAttribute("height", "0.3");
      platform2.setAttribute("width", "5.4");
      platform2.setAttribute("depth", "5.4");
      platform2.setAttribute("color", "gray");
      scene.append(platform2);
    }
  }

  snowhandle = document.querySelector("#snowhandle");
  snowhandle.r = 40;
  snowhandle.dr = -2;
  snowhandle.addEventListener("click", function(){
    snowhandle.activate = true;
    if(snowhandle.r >= -0.5){
      for(let i = 0; i < 25; i++){
        let x = rnd(-25,25);
        let z = rnd(-50,-25);
        let snowman = new Snowman(x, z);
        snowmen.push(snowman);
      }
    }
  })


  rockethandle = document.querySelector("#rockethandle");
  rockethandle.r = 40;
  rockethandle.dr = -2;
  rockethandle.addEventListener("click", function(){
    rockethandle.activate = true;
  })

  particlehandle = document.querySelector("#particlehandle");
  particlehandle.r = 40;
  particlehandle.dr = -2;
  particlehandle.addEventListener("click", function(){
    particlehandle.activate = true;
  })

  wire = document.querySelector("#wire");
  wireout = document.querySelector("#wireout");
  engine1 = document.querySelector("#engine1");
  engine1c = document.querySelector("#engine1c");
  engine2 = document.querySelector("#engine2");
  engine2c = document.querySelector("#engine2c");
  particle = document.querySelector("#particle");
  particle.dz = 0.025;
  particle.dy = 2;

  for(let i = 0; i < 100; i++){
    let x = rnd(-100,100);
    let z = rnd(-100, 100);
    let coin = new Coin(x,1,z);
    coins.push(coin);
  }

  for(let i = 0; i < 150; i++){
    let x = rnd(-100,100);
    let z = rnd(-100, -50);
    let tree = new Tree(x,0,z);
    trees.push(tree);
  }
  for(let i = 0; i < 150; i++){
    let x = rnd(25,100);
    let z = rnd(-50, 100);
    let tree = new Tree(x,0,z);
    trees.push(tree);
  }
  for(let i = 0; i < 150; i++){
    let x = rnd(-100,-25);
    let z = rnd(-50, 100);
    let tree = new Tree(x,0,z);
    trees.push(tree);
  }
  for(let i = 0; i < 20; i++){
    let x = rnd(-25,25);
    let z = rnd(67, 100);
    let tree = new Tree(x,0,z);
    trees.push(tree);
  }

  for(let i = 0; i < 1000; i++){
    let x = rnd(-200,200);
    let z = rnd(-200,200);
    let cloud = new Cloud(x,40,z);
    clouda.push(cloud);
  }

  for(let i = 0; i < 500; i++){
    let x = rnd(-200,200);
    let z = rnd(-200,200);
    let cloud = new Cloud(x,55,z);
    cloudb.push(cloud);
  }

  

  loop();
  })

function loop(){

  for(let coin of coins){
    coin.float();
    if(distance(camera,coin.obj) < 1){
      collected += 1;
      console.log(collected);
      console.log(camera.object3D.position);
    }
  }

  for(let cloud of clouda){
    cloud.move();
  }

  for(let cloud of cloudb){
    cloud.moveslow();
  }
  
  if(rockethandle.dr == 0){
    for(let rocket of rockets){
      rocket.go();
    }
    for(let smoke of smokes){
      smoke.go();
    }
  }

  if(snowhandle.activate){
    snowhandle.r += snowhandle.dr;
    if(snowhandle.r >= -40){
      snowhandle.setAttribute("rotation", {x:snowhandle.r, y:0, z:0})
    }else{
      snowhandle.dr = 0;
      snowhandle.activate = false;
    }
  }
 
  if(rockethandle.activate){
    rockethandle.r += rockethandle.dr;

    if(rockethandle.r >= -40){
      rockethandle.setAttribute("rotation", {x:rockethandle.r, y:0, z:0})
    }else{
      rockethandle.dr = 0;
      }
  }

  if(particlehandle.activate){
    particlehandle.r += particlehandle.dr;
    wire.setAttribute("color", "#00ff32");
    wireout.setAttribute("color", "#00b31e")
    
    if(particlehandle.r >= -40){
      particlehandle.setAttribute("rotation", {x:particlehandle.r, y:0, z:0})
    }else{
      particlehandle.dr = 0;
      engine1.setAttribute("color", "#00ff32");
      engine1c.setAttribute("color", "#00ff32");
      engine1.activate = true;
      }

      if(engine1.activate){
        particle.object3D.position.z += particle.dz;
        if(distance(engine1, particle) < 0.7){
          let r = rnd(0,255);
          let g = rnd(0,255);
          let b = rnd(0,255);
          particle.dz *= -1.1;
          particle.setAttribute("color", `rgb(${r}, ${g}, ${b})`);
        }
        if(distance(engine2, particle) < 0.7){
          let r = rnd(0,255);
          let g = rnd(0,255);
          let b = rnd(0,255);
          particle.dz *= -1.1;
          particle.setAttribute("color", `rgb(${r}, ${g}, ${b})`);
          engine2.setAttribute("color", "#00ff32");
          engine2c.setAttribute("color", "#00ff32");
        }
        if(Math.abs(particle.dz) >= 1.5){
          particle.dz *= -1;
          particle.object3D.position.z = 3.5;
          particle.object3D.position.y += particle.dy;
        }
      }

  }
    
  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}