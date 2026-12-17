---
layout: project
category: u04b-nested-loops
title: String Loop Practice
tags:
  - apcsa
---

1
```
public static String wToDoubleU(String myWord)

wToDoubleU("world") ⟶ "uuorld"

wToDoubleU("www.twitter.com") ⟶ "uuuuuu.tuuitter.com"
```


2
```
public static boolean hasRepeatLetters(String anyString)

hasRepeatLetters("Mario Bros") -> true

hasRepeatLetters("bradley") -> false

hasRepeatLetters("ohio") -> true

hasRepeatLetters("Ohio") -> false
```


3
```
// Precondition: assume someWord is always length 4 or more

public static String finalFourReversed(String someWord)

finalFourReversed("my word") -> "my drow"

finalFourReversed("Miami, FL") -> "MiamiLF ,"

finalFourReversed("code") -> "edoc"
```


4
```
public static String alternateCaps(String myText)

alternateCaps("Alternating Capital Letters") ⟶ "aLtErNaTiNg cApItAl lEtTeRs"

alternateCaps("Cook Book Look") ⟶ "cOoK BoOk lOoK"
```


5
```
// Precondition: assume word is always lowercase

public static String onlyAToM(String word)

onlyAToM("bradley") ⟶ "badle"

onlyAToM("ap computer science a") -> "acmeciecea"
```


6
```
public static String separateNStars(String txt, int n)

separateNStars("abc", 3) ⟶ "***a***b***c***"

separateNStars("Java Code", 1) ⟶ "*J*a*v*a* *C*o*d*e*"

separateNStars("testing", 0) ⟶ "testing"
```
