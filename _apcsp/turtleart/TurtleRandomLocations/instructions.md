---
layout: project
category: turtleart
title: Turtle Drawings At Random Locations
tags:
  - apcsp
---
Turtle Drawings At Random Locations

Pick two simple drawings from the list below (ghost and pumpkin, for example). You MAY re-use your code from the TrtSimpleDrawing project for one of them.

Define a function that will draw a single ghost (for example). Pick a color for this drawing (not black and white).

Define another function that will draw a single pumpkin (for example). Pick another color for this drawing (not black and white).

Define a main function named main() in which you:

  -  draw a bunch of your first drawing at random locations on 1/2 of the screen
  -  draw a bunch of your second drawing at random locations on the other 1/2 of the screen


Call your main function at the end of your file.

<table style="border-collapse: collapse; width: 100%;" border="1">
<tbody>
<tr>
<td>
Ghost<br>Pumpkin<br>UFO<br>Bat<br>Cloud<br>Candy<br>Kite<br>House<br>Tree
</td>
<td>
Pepperoni Pizza<br>Music Note (8th note or smaller)<br>Gift w/ bow on top<br>Ms. Pac-man (aka Pacman w/ bow)<br>Pair of cherries<br>Hamburger<br>Stick Person<br>Crescent moon<br>Bunches of grapes
</td>
<td>
Heart<br>Cat face<br>Bunny face<br>Butterfly<br>Triforce<br>Umbrella<br>Spider<br>Mushroom<br>Sun
</td>
<td>
Car or Truck<br>Flower<br>Peace sign<br>Dollar sign<br>Snowman<br>Block letter B<br>Bubble letter B<br>3D Cheese Wedge<br>3D Cube
</td>
</tr>
</tbody>
</table>

![Random Location Example](https://bradleycodeu.github.io/apcsp/turtleart/TurtleRandomLocations/randlocations11.jpg)

Here are some of the basic Python Turtle commands you may need:
```python
from turtle import *
tracer(0)
Turtle()
penup()
goto()
pendown()
color()
pencolor()
fillcolor()
begin_fill()
forward()
left()
right()
end_fill()
update()
```

### GOLD MEDAL CHALLENGE

Make each item a random color.

Instead of just randomly picking a location... generate a random number and round it to the nearest 50th. Your drawings will be randomly placed on a 50x50 grid.

![random Locations Challenge Examples](https://bradleycodeu.github.io/apcsp/turtleart/TurtleRandomLocations/randomLocationsChallengeExamples.jpg)