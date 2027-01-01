# Minesweeper
My first web game, a classic minesweeper,where you have to find mines in a 9*9 grid with numbers as hint, a number on a square means how many neighbours of it are mines.

# Features

1. 10 mines that appears randomly each game
2. Tapping a box to reveals it
3. Numbers show how many mines touch a box
4. Empty areas open automatically on tap, like a chain reaction 
5. right click (or hold on phone) to place or remove flags
6. you can't tap a box of its flagged
7. Live mine count, starts at 10 goes down when you flag 
8. Timer that starts on your first tap and stops when the game ends
9. on gameover, all mines are revealed and board is locked 
10. to win, find all mines and remove all safe boxes
11. Reset button to start a new game
12. Dark theme with sizes in em, so it fits small phone screens

# Setup

run:

`
git clone https://github.com/notforxelite/minesweeper.git
cd minesweeper
`
open `index.html` in your browser, or use local server with

`python -m http.server 8000
`
Then visit `http://localhost:8000`.

# My Idea

I wanted to build a game, after i made many websites, so i made the classic minesweeper with HTML Css and js

# AI Usage

I used Ai once, because my chrome had cached old js, and i didn't saw changes, then i used different ports each time, so i could test my changes again

# Struggles

The hardest part was debugging on a phone with no developer console, The browser kept a cached old `script.js`, and at one point a single broken first line `t board` instead of `const board` left the board empty. I solved it by printing errors in a popup and checking the server logs.

# What I Learnt
wayy too much about js function, css decoration and some html

# Demo
live at:
https://notforxelite.github.io/minesweeper/

# Image

![screenshot](screenshoot1.png)

# Thank you

Thanks for reviewing my project! hope you loved it, have a great day!
