const width = 1000;
const height = 1000;
const cellSize = 10;
let cells = [];
let next = [];
let running = false;

function setup() {
  createCanvas(width, height);
  initCells();
  strokeWeight(0.2);
  setInterval(increment, 500);
}

function draw() {

  background(220);
  drawCells();

}

function initCells() {
  for (let x = 0; x < width; x += cellSize) {
    const row = [];
    for (let y = 0; y < height; y += cellSize) {
      row.push(new Cell(x, y));
    }
    cells.push(row);
  }
}

function drawCells() {
  cells.forEach(row => {
    row.forEach(cell => {
      if (cell.alive) {
        fill(0);
      } else {
        fill(255);
      }
      square(cell.x, cell.y, cellSize);
    });
  });
}

function increment() {

  if (running) {

    next = structuredClone(cells);

    for (x = 0; x < cells.length; x++) {
      for (y = 0; y < cells[0].length; y++) {


        const neighbours = getNeighbours(x, y);
        const alive = getAmountAlive(neighbours);


        if (alive == 2 || alive == 3) {
          next[x][y].alive = true;
        } else {
          next[x][y].alive = false;
        }

      }
    }


    cells = structuredClone(next);

  }
}

function getNeighbours(x, y) {
  const neighbours = [];
  for (let i = -1; i < 2; i++) {
    for (let j = -1; j < 2; j++) {

      if(i == 0 && j == 0) {
        continue;
      }

      const xPos = x + i;
      const yPos = y + j;

      try {
        const neighbour = cells[xPos][yPos];
        if(neighbour !== undefined){
        neighbours.push(neighbour);
        }
     
      } catch (err) {
        // out of bounds
      }
     

    
    }
  }
  return neighbours;
}

function getAmountAlive(neighbours) {
  let alive = 0;
  neighbours.forEach(cell => {
    if (cell.alive) { alive++; }
  });
  return alive;
}


function mouseClicked() {
  if (!running) {
    cells.forEach(row => {
      row.forEach(cell => {
        if (mouseX >= cell.x && mouseX <= cell.x + cellSize && mouseY >= cell.y && mouseY <= cell.y + cellSize) {
          cell.alive = !cell.alive;
        }
      });
    });
  }
}

function keyPressed() {
  running = !running;
}

class Cell {
  constructor(x, y, alive = false) {
    this.x = x;
    this.y = y;
    this.alive = this.alive;
  }
}