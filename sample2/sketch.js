let img;
let t = 0;

function preload() {
  img = loadImage('assets/sunflower.png'); 
}

function setup() {
  createCanvas(600, 600);
  colorMode(HSB, 360, 100, 100);
}

function draw() {
  background(220);
  image(img, 0, 0);

  loadPixels();

  for (let i = 0; i < pixels.length; i += 4) {
    let c = color(pixels[i], pixels[i+1], pixels[i+2]);

    let h = hue(c);
    let s = saturation(c);
    let b = brightness(c);

    let newHue = (h + t) % 360;

    let newColor = color(newHue, s, b);

    pixels[i]   = red(newColor);
    pixels[i+1] = green(newColor);
    pixels[i+2] = blue(newColor);
  }

  updatePixels();

  t += 1;
}