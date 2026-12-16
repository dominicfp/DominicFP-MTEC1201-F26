//        D. F. P.        //
// 'Along the Grand Line' //
// For this semester, I want to explore the theme of Piracy in Fiction. //
// This sketch ties into the theme in that it portrays the ship //
// of the fictional Straw Hat Pirates from the manga and anime series One Piece. //

let cloudX = 800;
let circleX = 100;
let img2;

let index = 0

let wordArray = ["The", "One", "Piece", "Is", "Real"];

let cloudClass = new Cloud(90, 85, 120);

async function setup()
{
// canvas size
createCanvas(800, 800);

// call marine logo image
img2 = await loadImage ('bird.png');
}


function draw()
{
backGround();
thousandSunny();



fill (235, 64, 52);
textSize(35);
text(wordArray[0], 12, 200);
}

function mousePressed()
{
loop();
index = index + 1;
if (index == 4)
{
index = 0;
}
}

function backGround()
{
// sky
background (116, 227, 253);

// ocean + horizon
stroke (0,0,0);
fill (0, 60, 255);
rect (0, 625, 800, 400);

// sun
stroke (255, 244,0);
fill (255, 244, 0);
circle (circleX, 100, 120);
}

function thousandSunny()
{
// hull
stroke (4);
fill (157, 85, 0);
arc (620, 600, 220, 130, 0, PI);

// foremast sail
stroke (4);
fill (255,255,255);
rect (528, 515, 85, 75);

// foremast
stroke (2);
fill (157, 85, 0);
rect (570, 510, 5, 90);

// mizzenmast sail
stroke (4);
fill (255,255,255);
rect (640, 493, 65, 45);

// mizzenmast
stroke (2);
fill (157, 85, 0);
rect (670, 490, 5, 110);

// mizzenmast staysail
stroke (4);
fill (255,0,0);
rect (675, 545, 50, 50);
}

function clouds()
{
// top cloud
 //fill (255,255,255);
 //ellipse (cloudX - 175, 90, 185, 20);

// middle cloud
 //fill (255,255,255);
 //ellipse (cloudX - 110, 180, 238, 25);

// bottom cloud
 // fill (255,255,255);
 // ellipse (cloudX - 25, 270, 300, 30);
}

class Cloud {
  constructor(625, y, size) {
    this.x = 625;
    this.y = y;
    this.size = size;
  }

  display() {
    fill(255, 255, 255);
    ellipse(this.x, this.y, this.size, this.size / 2);
  }
}
