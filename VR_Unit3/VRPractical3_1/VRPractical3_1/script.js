let carousel,balloon1,balloon2,surpriseBox;

window.addEventListener("DOMContentLoaded",function() {
  carousel = document.getElementById("carousel-arms");
  carousel.r = 0;
  carousel.dr = 1;
  /* Challenge 1: Make the carousel rotate only when the mouse is on it.  Hint: Manipulate a flag called "rotate" between true and false. 
   Two event listeners required. */
  carousel.addEventListener("mouseenter", function(){
    this.rotate = true;
  })
  carousel.addEventListener("mouseleave", function(){
    this.rotate = false;
  })
  
  balloon1 = document.getElementById("balloon1"); //blue

  balloon1.y = 5
  balloon1.dy = -0.05;
  balloon1.r = 0;
  balloon1.dr = 5;

  /* Challenge 2: Make balloon1 fall when the user clicks on the balloon. Hint: Set a "flag" to true when the user clicks on balloon1 */
  balloon1.addEventListener("click", function(){
    this.fall = true;
  })

  surpriseBox = document.getElementById("surpriseBox"); //white box with red balloon
  /* Challenge 4: Make the red balloon "fly" up when you click on the surprise box.  
  Note: You are interacting with one object but animating another.  Not as hard as it sounds.  
  Set a flag for balloon2 upon the interaction with the surprisebox */

  surpriseBox.addEventListener("click", function(){
    this.clicked = true;
  })

  balloon2 = document.getElementById("balloon2"); //red
  balloon2.y = 0.5
  balloon2.dy = 0.05;
  

  loop();
}) 

function loop(){
  if(carousel.rotate){
    carousel.r += carousel.dr;
    carousel.setAttribute("rotation",{x:0, y:0, z: carousel.r});
  }
  if(balloon1.fall){
    //Challenge 3: Add the animation to make the balloon fall.  Hint: Look at the HTML to find out the original x and z coordinates.
    balloon1.y += balloon1.dy;
    balloon1.setAttribute("position", {x:4, y:balloon1.y, z:1});
    
    if(balloon1.r == 180){
      balloon1.dr = 0;
      balloon1.setAttribute("rotation",{x:0, y:0, z: balloon1.r});
    }else{
      balloon1.r += balloon1.dr;
      balloon1.setAttribute("rotation",{x:0, y:0, z: balloon1.r});
    }
  }
  //Challenge 5: Add a decision that checks for the flag on balloon2.  If the flag is true, make balloon2 fly up. Hint: Look at the HTML to find out the original x and z coordinates.
  
  if(surpriseBox.clicked){
    balloon2.y += balloon2.dy;
    balloon2.setAttribute("position", {x:-2, y:balloon2.y, z:0});
  }
  
  window.requestAnimationFrame( loop );
}


