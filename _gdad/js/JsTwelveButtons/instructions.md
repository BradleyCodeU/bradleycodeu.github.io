---
layout: project
category: js
title: Twelve Buttons Game
tags:
  - gdad
---
Read this tutorial about the CSS [display](https://www.w3schools.com/cssref/pr_class_display.php){:target="_blank"} property and/or this tutorial about changing the [visibility property with Javascript](https://www.w3schools.com/jsref/prop_style_visibility.asp){:target="_blank"}

  - You MUST add something to the page (an image or a button, for example) that is NOT displayed when the page loads, but IS displayed when a [button](https://www.w3schools.com/tags/tag_button.asp){:target="_blank"} is pressed.

  - Create a heading at the top of the page that says something like... "Find the button that makes the background RED"

  - Create 12 buttons that do weird things [onclick](https://www.w3schools.com/jsref/event_onclick.asp){:target="_blank"}.

Here is one way to change the background color:
```
"document.body.style.background='???';"
```

If you want to hide OR show something (a button, an image, a paragraph, a heading, etc), you will change ONE of the following CSS attributes:
```
"document.getElementById('myHiddenButton').style.display='???';"
```
```
"document.getElementById('myHiddenButton').style.visibility='???';"
```
```
"document.getElementById('myHiddenButton').style.opacity='???';"
```


### If you have already completed 1 or more Computer Science classes...

Add the following:
  - CSS that adds a [transition effect](https://www.w3schools.com/css/css3_transitions.asp){:target="_blank"} to all buttons
  - [CSS hover effect](https://www.w3schools.com/cssref/sel_hover.asp){:target="_blank"} that changes one button's color
  - CSS hover effect that changes one button's size
  - CSS hover effect that changes one button's [position, left, and/or top](https://www.w3schools.com/cssref/pr_class_position.asp){:target="_blank"}
  - CSS hover effect that creates a [2D transform](https://www.w3schools.com/css/css3_2dtransforms.asp){:target="_blank"} for one button
  - CSS hover effect that creates a [3D transform](https://www.w3schools.com/css/css3_3dtransforms.asp){:target="_blank"} for one button