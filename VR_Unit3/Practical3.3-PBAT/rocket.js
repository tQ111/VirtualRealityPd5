class Rocket{
    constructor(x, y, z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 3;
        let time = 0;

        this.obj = document.createElement("a-entity");
        
        let rocket = document.createElement("a-entity");
            let head = document.createElement("a-cone");
            head.setAttribute("radius-top", "0");
            head.setAttribute("radius-bottom", "0.5");
            head.setAttribute("height", "1");
            head.setAttribute("color", "red");
            head.setAttribute("position", "0 0 0");
            rocket.append(head);
            let body = document.createElement("a-cylinder");
            body.setAttribute("radius", "0.5");
            body.setAttribute("height", "2");
            body.setAttribute("color", "gray");
            body.setAttribute("position", "0 -1.5 0");
            rocket.append(body);
            let fire = document.createElement("a-cone");
            fire.setAttribute("radius-top", "0");
            fire.setAttribute("radius-bottom", "0.25");
            fire.setAttribute("height", "2");
            fire.setAttribute("color", "orange");
            fire.setAttribute("position", "0 -3.5 0");
            fire.setAttribute("rotation", "-180 0 0");
            rocket.append(fire);
        this.obj.setAttribute("position", {x:x, y:y, z:z});
        this.obj.append(rocket);
        


        scene.append(this.obj);
    }

    go(){
        time += 0.0005;
        console.log(Math.round(time));
        this.y += this.dy;
        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
    }

}