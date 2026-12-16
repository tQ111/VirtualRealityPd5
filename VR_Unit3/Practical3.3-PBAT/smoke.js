class Smoke{
    constructor(x, y, z){
        this.x = x;
        this.y = y;
        this.z = z;
        this.dy = 1.5;
        this.o = 0.2;
        this.do = 0.001;
        this.s = 1;
        this.ds = 3;

        this.obj = document.createElement("a-cone");
        this.obj.setAttribute("color", "grey");
        this.obj.setAttribute("opacity", "0.4");
        this.obj.setAttribute("position", {x:x, y:y, z:z});

        scene.append(this.obj);
    }

    go(){
        this.y += this.dy;
        this.o -= this.do;
        this.s += this.ds;

        this.obj.setAttribute("position",{x:this.x, y:this.y, z:this.z});
        this.obj.setAttribute("scale", {x:this.s/16, y:this.s, z:this.s/16});
        this.obj.setAttribute("opacity", this.o);
    }

}