let snowman1;

function setup() {
  createCanvas(600, 400);
  snowman1 = new Snowman(100, 300, 30);
}

function draw() {
  background(185, 238, 250);
  snowman1.show();
}

class Snowman {
  constructor(x, y, r = 40) {
    this.x = x;
    this.y = y;
    this.r = r;
    this.headR = this.r * 0.7; //Make head smaller than body
    this.headY = -this.r - this.headR * 0.5; //Make head sit on top of body
  }

  show() {
    push();
    translate(this.x, this.y);

    //Contours head and body
    stroke(0);
    strokeWeight(4);
    noFill();
    circle(0, 0, this.r * 2);
    circle(0, this.headY, this.headR * 2);

    //White fill head and body
    noStroke();
    fill(255);
    circle(0, 0, this.r * 2);
    circle(0, this.headY, this.headR * 2);

    pop();
  }
}
