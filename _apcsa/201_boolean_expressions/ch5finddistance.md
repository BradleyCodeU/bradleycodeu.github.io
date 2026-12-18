---
layout: project
category: 201_boolean_expressions
title: Find Distance
tags:
  - apcsa
---
You have two errands to run today. Your friend wants you to be able to go out tonight, so he agrees to run one of your errands for you.  
Imagine that you have a map of the area on a coordinate plane. Prompt for the x and y coordinates of your house. Next, prompt for the x and y coordinates of each errand location.  
Use the distance formula to calculate the distance to each errand. Display the distance to each location.
Display the number of the errand that is farther away from your house.

The distances will be considered to have similar distances if the distances are within 0.5 units of each other.

The THREE options are:

  - Similar distances
  - Errand 1 is farther
  - Errand 2 is farther


Sample Run #1:
```
The house
Enter x coordinate: 2
Enter y coordinate: 1
Errand 1
Enter x coordinate: 6
Enter y coordinate: 1
Errand 2
Enter x coordinate: 4
Enter y coordinate: 7
Errand 1 distance =                   4.0
Errand 2 distance =     6.324555320336759
Result =              Errand 2 is farther
```
Sample Run #2:
```
The house
X coordinate:  0
Y coordinate:  0
Errand 1
X coordinate:  6
Y coordinate:  2
Errand 2
X coordinate:  5
Y coordinate:  3
Errand 1 distance =     6.324555320336759
Errand 2 distance =     5.830951894845301
Result =                Similar distances
```
Sample Run #3:
```
The house
X coordinate:  1
Y coordinate:  2
Errand 1
X coordinate:  5
Y coordinate:  3
Errand 2
X coordinate:  3
Y coordinate:  5
Errand 1 distance =     4.123105625617661
Errand 2 distance =     3.605551275463989
Result =              Errand 1 is farther
```
