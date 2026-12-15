let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, snowman, rocket, cloud, smoke;
let rockets = [];
let snowmen = [];
let clouda = [];
let cloudb = [];
let smokes = [];
let time = 0;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");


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
    }
  }

  snowhandle = document.querySelector("#snowhandle");
  snowhandle.r = 40;
  snowhandle.dr = -2;
  snowhandle.addEventListener("click", function(){
    snowhandle.activate = true;
    if(snowhandle.r >= -10){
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
    
  window.requestAnimationFrame(loop);
}