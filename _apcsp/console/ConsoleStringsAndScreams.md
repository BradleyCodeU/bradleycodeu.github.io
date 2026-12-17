---
layout: project
category: console
title: Console Strings and Screams
tags:
  - apcsp
---
Concepts: concatenation, len(), string indexing, string slice

Read this article about [how to slice a string in Python](https://www.w3schools.com/python/python_strings_slicing.asp){:target="_blank"}

Write a code to prompt the user to enter their first name. Your program will respond with a welcome message for the user (Hello Steve!) and then print some information about the user's first name (length, starts with, ends with).

Next, prompt the user to enter their last name. Print some information about the user's last name (length, starts with, ends with).

Print the full name (Your full name is Steve Jobs).

Print your nick name is then the first 2 letters of your last name plus the first 2 letters of your last name. Read this article about [how to slice a string in Python](https://www.w3schools.com/python/python_strings_slicing.asp){:target="_blank"}.

Finally, scream! Create a variable named myScream that contains empty string. Make a loop that repeats for the length of the first name + the length of the second name, concatenating an "A" to myScream each repetition. After the loop, concatenate an "!" and print it.

Sample Output 1 (notice the length of the scream at the end):
```
Enter your first name: Steve
Hello Steve!
Length is
5
Starts with
S
Ends with
e
Enter your last name: Jobs
Length is
4
Starts with
J
Ends with
s
Your full name is Steve Jobs
Your nickname is JoJo
AAAAAAAAA!
```
Sample Output 2  (notice the length of the scream at the end):
```
Enter your first name: Bradley
Hello Bradley!
Length is
7
Starts with
B
Ends with
y
Enter your last name: Highschool
Length is
10
Starts with
H
Ends with
l
Your full name is Bradley Highschool
Your nickname is HiHi
AAAAAAAAAAAAAAAAA!
```

## Starter Template
```
print("Enter your first name:")
# Collect input
# Respond with a welcome message for the user. For example, Hello Steve!

print("Length is")

print("Starts with")

print("Ends with")

print("Enter your last name:")
# Collect input

print("Length is")

print("Starts with")

print("Ends with")

# Print the full name (Your full name is Steve Jobs).

# Print your nick name is then the first 2 letters of your last name plus the first 2 letters of your last name. Read this article about how to slice a string in Python.

# Finally, scream! Create a variable named myScream that contains empty string. Make a loop that repeats for the length of the first name + the length of the second name, concatenating an "A" to myScream each repetition. After the loop, concatenate an "!" and print it.
```
