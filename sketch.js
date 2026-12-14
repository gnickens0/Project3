let board1 = [

  [8, 0, 0, 5, 6, 4, 0, 0, 2],
  [0, 0, 1, 0, 8, 0, 9, 0 ,0],
  [5, 0, 0, 1, 0, 9, 0, 0, 7],
  [0, 0, 0, 8, 3, 1, 0, 0, 0],
  [0, 1, 0, 6, 4, 5, 0, 9, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 5, 0, 0, 7, 0, 0, 3, 0],
  [2, 6, 0, 3, 1, 8, 0, 4, 9],
  [1, 3, 4, 9, 0, 6, 7, 2, 8]

];

let set1 = [

  [8, 0, 0, 5, 6, 4, 0, 0, 2],
  [0, 0, 1, 0, 8, 0, 9, 0 ,0],
  [5, 0, 0, 1, 0, 9, 0, 0, 7],
  [0, 0, 0, 8, 3, 1, 0, 0, 0],
  [0, 1, 0, 6, 4, 5, 0, 9, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 5, 0, 0, 7, 0, 0, 3, 0],
  [2, 6, 0, 3, 1, 8, 0, 4, 9],
  [1, 3, 4, 9, 0, 6, 7, 2, 8]

];


let board1Answer = [

  [8, 7, 9, 5, 6, 4, 3, 1, 2],
  [6, 2, 1, 7, 8, 3, 9, 5, 4],
  [5, 4, 3, 1, 2, 9, 6, 8, 7],
  [4, 9, 6, 8, 3, 1, 2, 7, 5],
  [7, 1, 2, 6, 4, 5, 8, 9, 3],
  [3, 8, 5, 2, 9, 7, 4, 6, 1],
  [9, 5, 8, 4, 7, 2, 1, 3, 6],
  [2, 6, 7, 3, 1, 8, 5, 4, 9],
  [1, 3, 4, 9, 5, 6, 7, 2, 8]

];

let board2 = [

  [0, 0, 0, 6, 5, 0, 0, 0, 0],
  [7, 0, 0, 0, 4, 0, 9, 5, 2],
  [3, 0, 5, 1, 0, 0, 0, 0, 4],
  [0, 0, 3, 0, 0, 0, 0, 4, 5],
  [2, 0, 7, 0, 0, 0, 0, 9, 0],
  [4, 0, 0, 5, 2, 6, 0, 7, 0],
  [0, 7, 0, 0, 0, 8, 5, 0, 0],
  [0, 0, 4, 0, 0, 0, 7, 2, 0],
  [0, 9, 0, 0, 0, 5, 0, 6, 0]

];

let set2 = [

  [0, 0, 0, 6, 5, 0, 0, 0, 0],
  [7, 0, 0, 0, 4, 0, 9, 5, 2],
  [3, 0, 5, 1, 0, 0, 0, 0, 4],
  [0, 0, 3, 0, 0, 0, 0, 4, 5],
  [2, 0, 7, 0, 0, 0, 0, 9, 0],
  [4, 0, 0, 5, 2, 6, 0, 7, 0],
  [0, 7, 0, 0, 0, 8, 5, 0, 0],
  [0, 0, 4, 0, 0, 0, 7, 2, 0],
  [0, 9, 0, 0, 0, 5, 0, 6, 0]

];

let board2Answer = [

  [9, 4, 8, 6, 5, 2, 1, 3, 7],
  [7, 1, 6, 8, 4, 3, 9, 5, 2],
  [3, 2, 5, 1, 9, 7, 6, 8, 4],
  [1, 6, 3, 7, 8, 9, 2, 4, 5],
  [2, 5, 7, 3, 1, 4, 8, 9, 6],
  [4, 8, 9, 5, 2, 6, 3, 7, 1],
  [6, 7, 2, 4, 3, 8, 5, 1, 9],
  [5, 3, 4, 9, 6, 1, 7, 2, 8],
  [8, 9, 1, 2, 7, 5, 4, 6, 3]

];

let board3 = [

  [0, 5, 9, 0, 0, 0, 6, 0, 7],
  [0, 0, 0, 0, 4, 8, 0, 0, 0],
  [0, 2, 6, 5, 0, 0, 0, 0, 0],
  [7, 0, 0, 0, 0, 0, 0, 0, 8],
  [0, 0, 0, 3, 8, 9, 0, 0, 0],
  [1, 0, 0, 0, 0, 0, 0, 2, 0],
  [0, 7, 0, 0, 0, 4, 3, 0, 0],
  [2, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 9, 3, 0, 5, 0, 0]

];

let set3 = [

  [0, 5, 9, 0, 0, 0, 6, 0, 7],
  [0, 0, 0, 0, 4, 8, 0, 0, 0],
  [0, 2, 6, 5, 0, 0, 0, 0, 0],
  [7, 0, 0, 0, 0, 0, 0, 0, 8],
  [0, 0, 0, 3, 8, 9, 0, 0, 0],
  [1, 0, 0, 0, 0, 0, 0, 2, 0],
  [0, 7, 0, 0, 0, 4, 3, 0, 0],
  [2, 0, 0, 1, 0, 0, 0, 0, 0],
  [0, 0, 0, 9, 3, 0, 5, 0, 0]

];


let board3Answer = [

  [4, 5, 9, 2, 1, 3, 6, 8, 7],
  [3, 1, 7, 6, 4, 8, 2, 9, 5],
  [8, 2, 6, 5, 9, 7, 1, 3, 4],
  [7, 6, 3, 4, 2, 1, 9, 5, 8],
  [5, 4, 2, 3, 8, 9, 7, 1, 6],
  [1, 9, 8, 7, 6, 5, 4, 2, 3],
  [9, 7, 1, 8, 5, 4, 3, 6, 2],
  [2, 3, 5, 1, 7, 6, 8, 4, 9],
  [6, 8, 4, 9, 3, 2, 5, 7, 1]

];

let openWord = [];
const introWords = "SONDER"
const wordSpeed = 0.015

let firstLines = ['Does it hurt?', 'Knowing that you are unlike the people around you?', 'That youll never be like them at all?'];
let secLines = ['You watch them laugh, joke, go to eachother', 'They make it look so easy dont they?', 'Why were you made like this?'];
let thirdLines = ['You can try as hard as you want', 'You know you can never be like them', 'They will never understand you either.'];
let finalLines = ['That is okay, at least as okay as it can be', 'Sometimes they will try', 'They will not be able to fully understand you', 'But someday, someone will try'];
let lineNum = 0;
let lineIndex = 0;
let lastLetter = 0;
let lineDone = 0;

let image1;
let image2;
let image3;
let image4;
let image5;

let stageNum = 1;
let transitoning = false;
let completionNum = 0;

let pickRow = -1;
let pickCol = -1;

async function setup() {

  createCanvas(400, 400);
  cursor(CROSS);

  image1 = await loadImage('assets/image1.jpg');
  image2 = await loadImage('assets/image2.jpg');
  image3 = await loadImage('assets/image3.jpg');
  image4 = await loadImage('assets/image4.jpg');
  image5 = await loadImage('assets/image5.jpg');

}

function callBoard(){

  if ( stageNum == 1 ){

    return board1;

  }
  
  if ( stageNum == 2 ){

    return board2;

  }

  return board3;

}

function callBase(){

  if ( stageNum == 1 ){

    return set1;

  }
  
  if ( stageNum == 2 ){

    return set2;

  }

  return set3;

}

function runTransition(){

  transitoning = true;
  lineNum = 0;
  lineIndex = 0;
  lastLetter = millis();

}

function mousePressed(){

  if ( stageNum == 0 ) {

    stageNum = 1;
    runTransition();
    return;

  }

  if ( transitoning == true ){

    return;

  }

  if ( stageNum == 4 ){ 

    board1 = set1;
    board2 = set2;
    board3 = set3;
    pickCol = -1;
    pickRow = -1;
    stageNum = 0;
    return;

  }

  let column = floor( (mouseX - 40) / 35 );
  let row = floor( (mouseY - 50) / 35);

  if ( row >= 0 && row < 9 ){

    if ( column >= 0 && column < 9){

      pickRow = row;
      pickCol = column;

    }
  }

}

function keyPressed(){

  if ( stageNum < 1 || stageNum > 3 ){

    return;

  }
  
  if ( transitoning == true ){

    return;

  }

  if ( pickRow == -1 || pickCol == -1 ){

    return;

  }

  let refBoard = callBoard();
  let refBase = callBase();

  if ( refBase[pickRow][pickCol] == 0 ) {

    if ( key >= '1' && key <= '9' ){

      refBoard[pickRow][pickCol] = int(key);

    } 
    

  }

}

function startScreen(){

  push();

  let levels = 255;
  let shapeScale = 0.05;

  for ( let y = 0; y <= 100; y += 1){

    for ( let x = 0; x <= 100; x += 1 ){

      let cloudX = shapeScale * x;
      let cloudY = shapeScale * y;
      let cloudMove = shapeScale * frameCount;

      let movement = levels * noise( cloudX, cloudY, cloudMove );

      fill(movement);

    }

  }

  textAlign(CENTER);
  textStyle(BOLD);
  textSize(25);
  text('What is on your mind?', width / 2, 100);
  text('Why do you feel this way?', width / 2, 200);

  ellipseMode(CENTER);
  noStroke();

  for ( let x = 0; x <= 20; x++){

    for ( let y = 0; y <= 20; y++){

      fill(170, 170, 170, 50);
      circle(random(width), random(height), 20);

    }

  }

  pop();

  noStroke();

  fill(166, 138, 100);
  rect( 120, 265, 165, 60, 25);

  fill(229, 231, 235);
  rect( 125, 270, 155, 50, 25);

  
  textSize(15);
  textStyle(ITALIC);
  fill(0);
  text('Click to start game', 140, 300);

}

function endScreen() {

  push();
  textAlign(CENTER);
  textStyle(ITALIC);
  textSize(20);
  text('It is important to reflect.', width / 2, 160);
  text('Be aware, Be kind,', width / 2, 180);
  text('Know that these feelings are temporary', width / 2, 200);

  textSize(15);
  text('Click to reset game', width / 2, 280);
  pop();

}

function typeWriter( line ){

  let reading = line[lineNum];

  push();
  textAlign(LEFT, CENTER);
  textSize(20);
  fill(255);
  text( reading.substring(0, lineIndex), 20, 0, width - 40, height);
  pop();

  if ( lineIndex < reading.length ){

    if ( millis() > lastLetter + 100 ){

      lineIndex++;
      lastLetter = millis();

      if ( lineIndex == reading.length ){

        lineDone = millis();

      }

    }

  } else if ( millis() > lineDone + 2000 ) {

    lineNum++;
    lineIndex = 0;
    lastLetter = millis();

    if ( lineNum >= line.length ){

      transitoning = false;

    }

  }

}

function runIntro(){

  if ( stageNum == 1 ) {

    tint(51, 65, 85, 100);
    image(image1, 0, 0, width, height);
    typeWriter(firstLines);

  } else if ( stageNum == 2 ) {

    tint(51, 65, 85, 100);
    image(image2, 0, 0, width, height);
    typeWriter(secLines);

  } else if ( stageNum == 3 ) {

    tint(51, 65, 85, 100);
    image(image3, 0, 0, width, height);
    typeWriter(thirdLines);

  } else if ( stageNum == 4 ){

    image(image4, 0, 0, width, height);
    typeWriter(finalLines);

  }

}

function drawBoard( board, boardsAnswer, baseNums){

  textSize(18);
  completionNum = 0;

  image(image5, 0, 0, width, height);

  fill(229, 231, 235);
  rect(40, 50, 315, 315);

  if ( pickRow != -1 && pickCol != -1 ) {

    noStroke();
    fill(229, 231, 235);
    rect( ( pickCol * 35 ) + 40, ( pickRow * 35 ) + 50, 35, 35);

  }

  let hoverCColor = floor( ( mouseX - 40 ) / 35 );
  let hoverRColor = floor( ( mouseY - 50 ) / 35 );

  if ( hoverRColor >= 0 && hoverRColor < 9 ){

    if ( hoverCColor >= 0 && hoverCColor < 9){

      if ( baseNums[hoverRColor][hoverCColor] == 0 ){

        noStroke();
        fill(170, 170, 170, 150);
        rect( ( hoverCColor * 35 ) + 40, ( hoverRColor * 35 ) + 50, 35, 35);

      }

    }

  }

  stroke(0);

  for ( let x = 0; x <= 9; x++ ) {

    if ( x % 3 == 0 ) {

      strokeWeight(3);

    } else {

      strokeWeight(1);

    }

    line( (x * 35) + 40, 50, (x * 35) + 40, 365)
    line(40, (x * 35) + 50, 355, (x * 35) + 50)

  }

  noStroke();

  for ( let rows = 0; rows < 9; rows++ ){

    for ( let column = 0; column < 9; column++ ) {

      if ( board[rows][column] != 0 ){

        if( baseNums[rows][column] !=0 ){

          fill(51, 65, 85);
          textStyle(BOLD);

        } 

        } else {

          fill(168, 138, 100);
          textStyle(NORMAL);

      }

        text( board[rows][column] , column * 35 + 53, rows * 35 + 73);
        
      if ( board[rows][column] === boardsAnswer[rows][column] )
      {

        completionNum++;
        
      }
    }

  }

}

function draw() {

  background(220);

  if ( stageNum == 0) {

    startScreen();

  } else if ( transitoning == true ){

    runIntro();

  } else if ( stageNum == 4 ){

    endScreen();

  } else {

    if ( stageNum == 1 ) {

    drawBoard(board1, board1Answer, set1);
    textStyle(BOLD);
    fill(255);
    text('Percent completed: ' + (int(completionNum / 81 * 100)) + ' %', 100, 30);

  }

  if ( stageNum == 2 ) {

    drawBoard(board2, board2Answer, set2);
    textStyle(BOLD);
    fill(255);
    text('Percent completed: ' + (int(completionNum / 81 * 100)) + ' %', 100, 30);

   
  }

  if ( stageNum == 3 ) {

    drawBoard(board3, board3Answer, set3);
    textStyle(BOLD);
    fill(255);
    text('Percent completed: ' + (int(completionNum / 81 * 100)) + ' %', 100, 30);

  }

  if ( completionNum == 81 ){

    stageNum++
    pickCol = -1;
    pickRow = -1;
    runTransition();

  }

  }

}