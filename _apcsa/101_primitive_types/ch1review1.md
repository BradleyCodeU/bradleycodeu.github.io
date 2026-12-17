---
layout: project
category: 101_primitive_types
title: Ch1 Computer Parts
tags:
  - apcsa
---

Complete the following review exercises. Write your answers in the Canvas assignment text box.

  -  1: Which parts of a computer can store program code and user data?
  -  2: Which parts of a computer serve to give information to the user?
  -  3: Which parts of a computer take user input?
  -  4: Explain two benefits of using Java over machine code.
  -  5: What does this program print?

     ```
     public class Test
     {
       public static void main(String[] args)
       {
         System.out.println("39 + 3");
         System.out.println(39 + 3);
         System.out.println("39" + 3);
       }
     }
     ```

  -  6: What does this program print? Pay close attention to spaces.

     ```
     public class Test
     {
       public static void main(String[] args)
       {
         System.out.print("Hello");
         System.out.println("World");
       }
     }
     ```

  -  7: What is the compile-time error in this program and how would you fix it?

  ```
  public class Test
  {
    public static void main(String[] args)
    {
      System.out.print("Hello", "World!");
    }
  }
  ```

  -  8: *Answer using pseudocode*: Describe the steps required for getting the user to type the price of gas at three separate gas stations and then computing the average price.
