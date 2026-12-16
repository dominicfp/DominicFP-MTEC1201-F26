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

let cloudClass1;
let cloudClass2;
let cloudClass3;

async function setup()
{
createCanvas(800, 800);

img2 = await loadImage ('png-assets/bird.png');

cloudClass1 = new Cloud(625, 90, 185);
cloudClass2 = new Cloud(625, 180, 238);
cloudClass3 = new Cloud(625, 270, 300);
}


function draw()
{
backGround();
thousandSunny();

//cloudClass1.display();
//cloudClass2.display();
//cloudClass3.display();

fill (235, 64, 52);
textSize(35);
text(wordArray[0], 12, 200);

//for (let circleX = 800; circleX > 0; circleX -= 10) {
 (circleX, 100, 120);
}


function mousePressed()

//loop();
//index = index + 1;
//if (index == 4)
//{
//  index = 0;
//}
//}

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

function mousePressed()
{
loop();
index = index + 1;
if (index == word.length)
{
index = 0;
}
}