function setup() {
  createCanvas(400, 400);
}
let xJogador1=0;
let xJogador2=0;

function draw() {
  ativaJogo();
  desenhaJogadores();
  desenhaLinhaDeChegada();
  verificarVercendor();
  
}
  function ativaJogo() {
    if(focused== true){
      background(220);
    } else {background(" rgb(238,178,178)")
           } 
  }
  
  
  
  
  
    background(220);{
  textSize(60)
  text("🛫",xJogador1,100)
  text("🛸",xJogador2,210)
  rect(350,0,10,400)
  xJogador1 = xJogador1 + random(5);
  xJogador2 = xJogador2 + random(5);
  
  if(xJogador1 >350){
    textSize(30)
    text("Jogador 1 VENCEU!",50,200)
    noLoop()
    if(xJogador2 >350){
      text("Jogador 2 VENCEU!",50,200)
      noLoop()
    }
  }
}