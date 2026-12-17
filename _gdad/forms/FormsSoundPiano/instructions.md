---
layout: project
category: forms
title: Forms Sound Piano
tags:
  - gdad
---
![Screenshot of Sample Sequencer](https://bradleycodeu.github.io/gdad/forms/samplesequencer.jpg)

Download one of these and pick 10 sounds to use:
  - [Alice Sound Library 1](https://bradleycodeu.github.io/gdad/audio/AliceSoundLibrary.zip)
  - [Alice Sound Library 2](https://bradleycodeu.github.io/gdad/audio/AliceSoundLibraryExpansionPackOne.zip)
  - [Essential Retro Video Game Sound Effects Collection](https://bradleycodeu.github.io/gdad/audio/EssentialRetroVideoGameSoundEffectsCollection.zip)
  - [Chipshop Deluxe 16bit](https://bradleycodeu.github.io/gdad/audio/Chipshop16bit.zip)


1. In the script section, load all 10 of the sounds. For example...
```
// when the page loads
let soundA = new Audio("drum.mp3");
```

1. Create a button class so that all of your piano keys look almost identical. Add a [hover](https://www.w3schools.com/cssref/sel_hover.asp){:target="_blank"} effect and an [active](https://www.w3schools.com/cssref/sel_active.asp){:target="_blank"} effect.

1. Each of the piano keys can simply play ONE sound using onclick. For example, onclick="soundA.play()"

1. Make a giant Play button. [Click here to get the JS code for the giant Play button](https://gist.githubusercontent.com/ohiofi/c6b2bca45c7a9aa1bc9741afc1f79973/raw/3fd66936569430a6f38f489848f9665a342b7037/JS%2520play%2520button)

1. Once you've copy/pasted that code and added your variables to the array/list, give your giant play button onclick="playSong(yourSoundArray)"

1. Add code to set the background to a random color.

### If you have already completed 1 or more Computer Science classes...

You MUST ALSO add the ability to play sounds by pressing keyboard keys.
```
// create an event listener function that runs when any key is pressed down
window.onkeydown = function(){
    // check if event.key equals a specific key
    if(event.key == "a"){
       //play a sound
       //change bg color
    }
    if(event.key == "s"){
       //play a sound
       //change bg color
    }
};
```

Read this tutorial about [key events](https://www.w3schools.com/jsref/event_key_key.asp){:target="_blank"}
