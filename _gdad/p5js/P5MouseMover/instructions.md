---
layout: project
category: p5js
title: P5 Mouse Mover
tags:
  - gdad
---

In this project you will use what you learned in [Khan Academy Drawing with Code](https://www.khanacademy.org/computing/computer-programming/programming#drawing-basics) (how to draw with ellipse(), rect(), fill(), line(), etc).

### Requirements:

  - Add your code inside of the script.js file and in the draw() section.
  - Create your own unique drawing with code. Make it something recognizable, not just a blob. For example... a ghost, a skateboarder, a big chungus, etc.
  - Your drawing MUST combine several shapes: ellipse(), rect(), fill(), line(), etc
  - Use mouseX and mouseY to make your drawing follow the mouse pointer around the screen. mouseX and mouseY are built-in variables that are part of p5js. mouseX will give you the current x coordinates of the mouse.
  - The mouse pointer MUST be centered in the middle of the drawing.
  

### Final Steps:

  - Show Mr Riley how your drawing follows the mouse pointer.
  - Change your code so that the drawing moves by itself (like the Khan Academy Shooting Stars). Show Mr Riley.
  - Change your code so that if your mouse is left of the drawing it slowly moves left and if your mouse is right of the drawing it slowly moves right. Show Mr Riley



### Starter Code:

index.html
```
<!DOCTYPE html>
<html lang="en">
  <head>
    <script src="https://cdn.jsdelivr.net/npm/p5@1.11.11/lib/p5.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/p5@1.11.11/lib/addons/p5.sound.min.js"></script>
    <link rel="stylesheet" type="text/css" href="style.css">
    <meta charset="utf-8" />
  </head>
  <body>
    <main>
    </main>
    <script src="sketch.js"></script>
  </body>
</html>

```

style.css
```
html, body {
  margin: 0;
  height: 100%;
  width:100%;
  overflow: hidden
}

```

sketch.js
```
// create global variables up here
let foobar = 500;

function setup(){ // only when game loads
  createCanvas(windowWidth,windowHeight);

}

function draw(){ // this is a built-in forever loop
  background("lightblue");

  rect(200,200,100,50)
  
  ellipse(mouseX,mouseY,50,50);
  
}
```


