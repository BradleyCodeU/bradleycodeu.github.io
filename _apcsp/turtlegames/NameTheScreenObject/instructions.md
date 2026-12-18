---
layout: project
category: turtlegames
title: Name the Screen Object
tags:
  - apcsp
---
Name the Screen object and you can control it using its methods.

```python
from turtle import *

gameScreen = Screen()
gameScreen.tracer(0)
gameScreen.bgcolor('green')

def newBG():
  gameScreen.bgcolor('red')

gameScreen.onkey(newBG,"Space")
gameScreen.listen()

while True:
  gameScreen.update()
```



