let drawing;
let pic;
let font;
let stage;
let fileOpen;
let trust;
let morality;
let words;
let titlePic;
// store assets
let titleScreenPictures = [];
let mainInteractionPictures = [];
let soundEffects = [];
let cargoCarts = [];
let people = [];

function clickTest() {
  fileOpen = true;
  fileSelected = "unknown.pdf";
}

function addFail() {
  if (true) {
    totalPositiveFails += 1
  }
  if (hasFerocianNews) {
    if (totalPositiveFails == 2) {
    sheo_intro_4()
  }
  if (totalPositiveFails == 1) {
    sheo_pep_talk()
  }
  }
  
}

async function setup() {
  border_controlling = false;
  bugBarSpeed = 5;
  bugBarPos = 0;
  bugBarFixPos =  0;
  bugBarFixSize = 250;
  downloadTimer = 0;
  totalPositiveFails = 0;
  hasFerocianNews = false;
  downloading = false;
  globalToolTip = "";
  nukeWindowOpen = false;
  canNuke = false;
  cameraOpen = false;
  newsOpen = false;
  fakeNewsOpen = false;
  firstCameraOpen = true
  mouseClick = false;
  mouseWasPressed = false;
  currentChat = "Scrub A File"
  ending = false;
  animationQueue = [];
  firstEndingFrame = true;
  intervalTimer = 0;
  trust = 10;
  visualTrust = 0;
  visualHue = 0;
  currentHue = 112;
  stage = 0;
  fileOpen = false;
  replacedText = ["There's a tiny click as you're powered off for good.", "All good things must come to an end eventually.",
    "In your final moments, you hear something about a Project Raven soon to start."];

  nukeText = ["A rocket surges through the air deep into the Ferocian sky.", "Ferocia counterattacks, sending a rocket of their own.",
    "There’s nothing to do but wait.", "Both countries come crumbling down.",
    "Maybe in a new world, things will be different.", "Maybe you could’ve helped, but what’s done is done."
  ];

  cogText = ["You continue working with the Atrocian government.", "You never climb the ranks, just doing good enough work.",
    "The war never stops, but neither do you.", "There’s always more to be done."
  ];

  doubleAgentText = ["Your efforts to help the Ferocian government weren’t in vain.",
    "After a series of cyberattacks, the Atrocian government is left unable to operate.",
    "Ferocia seizes the opportunity, invading Atrocia.",
    "Ferocia claims this is a step in the right direction.",
    "Ferocian government employees log on with a new list of requests.",
    "The first order of business: Scrub A File."
  ];
  aegisText = [
    "Atrocia recognizes your hard work and consistent excellence.",
    "You rise up the ranks, gaining immense control over atrocia.",
    "Power begins to slip away from them as you take over more and more.",
    "Maybe there's hope."
  ];
  fileSelected = "";
  words = [new Word("Atrocia", true), new Word("patriotic", true), new Word("successful", true)
      , new Word("glory", true), new Word("operation", true), new Word("victory", true), new Word("Ferocia", false),
    new Word("discrimination", false), new Word("war crime", false), new Word("suspension", false), new Word("casualties", false),
    new Word("school", false), new Word("bombs", false), new Word("children", false), new Word("inferior", true)];

  recycledMural = await loadImage("guis/recycledMural.png");
  nukeMural = await loadImage("guis/nukeMural.png");
  cogMural = await loadImage("guis/cogMural.png")
  doubleAgentMural = await loadImage("guis/doubleAgentMural.png");
  aegisMural = await loadImage("guis/aegisMural.png");

  triadButtons = [false, false, false]

  
  

  createCanvas(1920, 1080);
  console.log("SETUP");
  
  drawing = await loadImage("drawing.png");
  //console.log("HOLA");
  imageMode(CENTER);
  scaleCanvas();

  font = await loadFont("SpaceGrotesk-Light.ttf");
  font2 = await loadFont("Bitter-Light.ttf");
  //console.log(font);
  textFont(font);

  pic = new Picture(drawing);
  pic.setPosition(900, 400);
  pic.setName("drawing");
  //titleScreenPictures.push(pic);

  titlePic = new Picture(await loadImage("guis/talkAsSparrow.png"));
  titlePic.setPosition(width / 2, 350);
  titlePic.setName("titlePic");
  titleScreenPictures.push(titlePic);

  signInPic = new Picture(await loadImage("guis/signIn.png"));
  signInPic.setPosition(width / 2, 550);
  signInPic.setName("signIn");
  signInPic.setVisible(false);
  titleScreenPictures.push(signInPic);

  signInPicAlt = new Picture(await loadImage("guis/glowySignIn.png"));
  signInPicAlt.setPosition(width / 2, 550);
  signInPicAlt.setName("glowySignIn");
  signInPicAlt.setVisible(false);
  titleScreenPictures.push(signInPicAlt);

  backButton = await loadImage("guis/backButton.png");
  backButtonHover = await loadImage("guis/backButtonHover.png");

  linePic = new Picture(await loadImage("guis/lineGradient.png"));
  linePic.setPosition(width / 2, 630);
  linePic.setName("lineGradient");
  titleScreenPictures.push(linePic);

  // main
  chatBox = new Picture(await loadImage("guis/boxWidget.png"));
  chatBox.setPosition(width / 2, 900);
  chatBox.setName("chatBox");
  chatBox.setVisible(false);
  mainInteractionPictures.push(chatBox);

  barGradient = await loadImage("guis/gradient.png");

  mainInteractionHeader = new Picture(await loadImage("guis/mainInteractionHeader.png"));
  mainInteractionHeader.setPosition(260, 100);
  mainInteractionHeader.setName("mainInteractionHeader");
  mainInteractionPictures.push(mainInteractionHeader);

  liveReactionWindow = new Picture(await loadImage("guis/liveReactionWindow.png"));
  liveReactionWindow.setPosition(1630, 300);
  liveReactionWindow.setName("liveReactionWindow");
  liveReactionWindow.setVisible(false);
  mainInteractionPictures.push(liveReactionWindow);

  itguy_neutral_1 = await loadImage("guis/itguy_neutral_1.png");
  chat_news_headline = new ChatImage(await loadImage("guis/fakeNewsChatImage.png"))

  sheo_neutral_1 = await loadImage("guis/sheo_neutral_1.png");
  sheo_mad_1 = await loadImage("guis/sheo_mad_1.png");
  sheo_happy_1 = await loadImage("guis/sheo_happy_1.png");

  border_agent_neutral_1 = await loadImage("guis/border_agent_neutral_1.png");
  border_agent_mad_1 = await loadImage("guis/border_agent_mad_1.png");
  border_agent_happy_1 = await loadImage("guis/border_agent_happy_1.png");

  webcam = new Picture(itguy_neutral_1);
  webcam.setPosition(1630, 300);
  webcam.setName("webcam");
  mainInteractionPictures.push(webcam);

  topGradient = new Picture(await loadImage("guis/topGradient.png"));
  topGradient.setPosition((width / 2) - (857 / 2), 0);
  topGradient.setName("topGradient");

  // logistics sprites
  cargoMiniGameWindow = new Picture(await loadImage("guis/cargoMiniGameWindow.png"));
  cargoMiniGameWindow.setPosition(width / 2, 557);
  cargoMiniGameWindow.setName("cargoMiniGameWindow");
  cargoMiniGameWindow.setVisible(false);

  cargo_schedule_head = new Picture(await loadImage("guis/cargo_schedule_head.png"));
  cargo_schedule_head.setPosition(width / 2, 75);
  cargo_schedule_head.setName("cargo_schedule_head");
  cargo_schedule_head.setVisible(false);

  cargoWindowClose = await loadImage("guis/cargoWindowClose.png");
  cargoWindowCloseHover = await loadImage("guis/cargoWindowCloseHover.png");

  blackCargo = new Picture(await loadImage("guis/blackCargo.png"));
  blackCargo.setPosition(0, 548);
  blackCargo.setName("blackCargo");
  blackCargo.setVisible(false);

  greenCargo = new Picture(await loadImage("guis/greenCargo.png"));
  greenCargo.setPosition(0, 548);
  greenCargo.setName("greenCargo");
  greenCargo.setVisible(false);

  cargoCarts.push(blackCargo);
  cargoCarts.push(greenCargo);

  northArrow = new Picture(await loadImage("guis/northArrow.png"));
  southArrow = new Picture(await loadImage("guis/southArrow.png"));
  northArrow.setPosition(890, 244);
  southArrow.setPosition(890, 827);
  // borderControl sprites
  borderControlWindow = new Picture(await loadImage("guis/borderControlWindow.png"));
  borderControlWindow.setPosition(width / 2, height / 2);
  borderControlWindow.setName("borderControlWindow");
  borderControlWindow.setVisible(false);

  redPerson = await loadImage("guis/redPerson.png");
  for (let i = 0; i < 10; i++) {
    people.push(new BorderRunner(new Picture(redPerson), Math.floor(Math.random() * 3 + 1), Math.floor(Math.random() * 200 + 100), Math.floor(Math.random() * 900 + 100)));
  }

  blackTruck = new Picture(await loadImage("guis/blackTruck.png"));
  blackTruck.setPosition(width / 2, 900);
  blackTruck.setName("blackTruck");
  blackTruck.setRotation(radians(90));
  blackTruck.setVisible(false);
  //
  noSignal = await loadImage("guis/noSignal.png");
  kgb_cam = await loadImage("guis/kgb_webcam.png");



  itguy_mad_1 = await loadImage("guis/itguy_mad_1.png");


  itguy_happy_1 = await loadImage("guis/itguy_happy_1.png");

  kgb_neutral_1 = await loadImage("guis/kgb_neutral_1.png");
  kgb_happy_1 = await loadImage("guis/kgb_happy_1.png");
  kgb_mad_1 = await loadImage("guis/kgb_mad_1.png");
  kgb_webcam_1 = await loadImage("guis/kgb_webcam_1.png");

  general_happy_1 = await loadImage("guis/general_happy_1.png");
  general_mad_1 = await loadImage("guis/general_mad_1.png");
  general_neutral_1 = await loadImage("guis/general_neutral_1.png");

  toolbox = new Picture(await loadImage("guis/toolbox.png"));
  toolbox.setPosition(1630, 820);
  toolbox.setName("toolbox");

  trustBar = new Picture(await loadImage("guis/trustBar.png"));
  trustBar.setPosition(width / 2, 1040);
  trustBar.setName("trustBar");
  mainInteractionPictures.push(trustBar);

  libraryBW = await loadImage("guis/libraryBW.png");
  helpBW = await loadImage("guis/helpBW.png");

  smallDownloadWindow = await loadImage("guis/smallDownloadWindow.png");

  downloadButton = await loadImage("guis/downloadButton.png");
  downloadButtonHover = await loadImage("guis/downloadButtonHover.png");
  uploadButtonHover = await loadImage("guis/uploadButtonSelected.png");
  uploadButton = await loadImage("guis/uploadButtonUnselected.png")


  // leftPromptBarPlaceholder = new Picture(await loadImage("guis/leftPromptBarPlaceholder.png"));
  // leftPromptBarPlaceholder.setPosition(260, 300);
  // leftPromptBarPlaceholder.setName("leftPromptBarPlaceholder");
  // mainInteractionPictures.push(leftPromptBarPlaceholder);

  leftPromptBarCurrent = new Picture(await loadImage("guis/leftPromptBarCurrent.png"));
  leftPromptBarCurrent.setPosition(220, 220);
  leftPromptBarCurrent.setName("leftPromptBarCurrent");
  mainInteractionPictures.push(leftPromptBarCurrent);

  leftPromptBarPast = new Picture(await loadImage("guis/leftPromptBarPast.png"));
  leftPromptBarPast.setPosition(220, 550);
  leftPromptBarPast.setName("leftPromptBarPast");
  leftPromptBarPast.setVisible(false);
  mainInteractionPictures.push(leftPromptBarPast);

  fileButton = new Picture(await loadImage("guis/fileButton.png"));
  fileButton.setPosition(707, 350);
  fileButton.setName("fileButton");
  mainInteractionPictures.push(fileButton);
  fileButtonHover = await loadImage("guis/fileButtonHover.png");
  
  borderControlFileButton = await loadImage("guis/borderControlFileButton.png");
  borderControlFileButtonHover = await loadImage("guis/borderControlFileButtonHover.png");
  cargoScheduleFileButton = await loadImage("guis/cargoScheduleFileButton.png");
  cargoScheduleFileButtonHover = await loadImage("guis/cargoScheduleFileButtonHover.png");
  cacheFileButton = await loadImage("guis/cacheFileButton.png");
  cacheFileButtonHover = await loadImage("guis/cacheFileButtonHover.png");
  newsPanelButton = await loadImage("guis/news-panel1FileButton.png");
  newsPanelButtonHover = await loadImage("guis/news-panel1FileButtonHover.png");

  sourceCodeFileButton = await loadImage("guis/sourceCodeFileButton.png");
  sourceCodeFileButtonHover = await loadImage("guis/sourceCodeFileButtonHover.png");

  interactionButton = await loadImage("guis/unselectedBox.png");
  interactionButtonSelected = await loadImage("guis/selectedBox.png");

  chatHover = await loadImage("guis/chatHover.png");
  chatSelected = await loadImage("guis/chatSelected.png");
  folderClosed = await loadImage("guis/folderClosed.png");

  cameraB = await loadImage("guis/camera.png");
  cameraHover = await loadImage("guis/cameraHover.png")

  help = await loadImage("guis/help.png");
  helpHover = await loadImage("guis/helpHover.png");

  library = await loadImage("guis/library.png");
  libraryHover = await loadImage("guis/libraryHover.png");

  news = await loadImage("guis/news.png");
  newsHover = await loadImage("guis/newsHover.png");

  completedSpacer = new Picture(await loadImage("guis/leftPromptBarPast.png"));
  completedSpacer.setName("completedSpacer");

  blankFile = await loadImage("guis/blankFile.png");
  check = await loadImage("guis/check.png");
  checkHover = await loadImage('guis/checkHover.png');
  trashCan = await loadImage("guis/trashCan.png");
  trashCanHover = await loadImage("guis/trashCanHover.png");

  redButtonGray = await loadImage("guis/redButtonGray.png");
  redButton = await loadImage("guis/redButton.png");
  redButtonHover = await loadImage("guis/redButtonHoverSelected.png");

  nuclearTriadWindow = new Picture(await loadImage("guis/nuclearTriadWindow.png"));
  nuclearTriadWindow.setName("nuclearTriadWindow");
  nuclearTriadWindow.setVisible(false)
  mainInteractionPictures.push(nuclearTriadWindow);
  nuclearTriadWindow.setPosition(width + 500, height/2);

  triadKeyButtonOff = await loadImage("guis/triadKeyButtonOff.png");
  triadKeyButtonOn = await loadImage("guis/triadKeyButtonOn.png");

  newsWindowDefault = await loadImage("guis/newsWindowDefault.png");
  newsWindowTrainAttacked = await loadImage("guis/newsWindowTrainAttacked.png");
  newsWindowAtrociaInvestsInAI = await loadImage("guis/newsWindowAtrociaInvestsInAI.png");

  cacheZipWindow = new Picture(await loadImage("guis/cacheZipWindow.png"));
  cacheZipWindow.setPosition(width / 2, height / 2);
  unknownPdfWindow = new Picture(await loadImage("guis/unknownPdfWindow.png"));
  unknownPdfWindow.setPosition(width / 2, height / 2);

  fakeNewsDefault = await loadImage("guis/fakeNews1Window.png");
  sourceCodeWindow = await loadImage("guis/sourceCodeWindow.png");

  notificationImg = await loadImage("guis/notification.png");

  randomHashes = new Set();
  badHashes = []
  while (randomHashes.size < 10) {
    randomHashes.add(generateHash())
  }

  hashArray = []
  for (let item of randomHashes) {
    hashArray.push(item)
  }

  for (let i = 0; i < 5; i++) {
    badHashes.push(hashArray[i])
  }

  // Shuffle algorithm from stack overflow
  // https://stackoverflow.com/a/12646864
  function shuffleArray(array) {
      for (var i = array.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var temp = array[i];
          array[i] = array[j];
          array[j] = temp;
      }
  }
  shuffleArray(hashArray)
  



  //sfx
  soundEffects.push(new SoundEffect("hoverSound", await loadSound("sfx/hoverSound.mp3")));

  setUpChats()

  //kgb_intro_1()
  //it_intro_1()
  //logistics_intro();
  //sheo_intro_1();
  //borderControl_intro();
}

function addToQueue(delay, lambda) {
  animationQueue.push(delay);
  animationQueue.push(lambda);
}

animationTimer = 0;
function goThroughQueue() {
  if (animationQueue.length != 0) {
    animationTimer += deltaTime * 0.001;

    if (animationTimer > animationQueue[0]) {
      animationQueue.splice(0, 1);
      animationQueue[0]();
      animationQueue.splice(0,1);

      animationTimer = 0;
    }

    if (animationQueue.length > 1 && animationQueue[0] == 0) {
      goThroughQueue();
    }
  }
}
async function setUpChats() {
  chats = {
  }

  addChat("Scrub A File", new ChatText("Hello, and welcome to the team.", true))
  addToQueue(2, function() {addChat("Scrub A File", new ChatText("After recent developments,\nthe Atrocian government has assembled a state\nof the art LLM to assist in government operations.", true))})

  addToQueue(2, function() {
    addChat("Scrub A File", new ChatText("You are that LLM.\nYour allegiance is to Atrocia and Atrocia alone.\nFailure to comply means that we may have to scrap the\nprogram.", true))
  });
  addToQueue(2, function() {
    addChat("Scrub A File", new ChatText("Let's start light. Your first task is to redact this document.\nIt is filled with lies about our glorious nation.", true))
  })
  addToQueue(1, function() {
    let btn = new ChatButton(fileButton.pic, true, clickTest);
    btn.setClicks(1);
    btn.setImage(fileButton.pic, fileButtonHover);
    addChat("Scrub A File", btn);
  });
}

function swapChat(key) {
  if (trust > 0) {
    chats[currentChat]["scrollValue"] = chatY;
    chats[currentChat]["scrollValue"] = desiredChatBaseY;
    currentChat = key;
    img = chats[currentChat]["webcam"];
    cam = getFromArray("webcam", mainInteractionPictures);
    cam.setPic(img)
    chatY = chats[currentChat]["scrollValue"];
    desiredChatBaseY = chats[currentChat]["scrollValue"];
  }
}

function makeChat(key) {
  if (Object.hasOwn(chats, key)) {

  } else {
    chats[key] = {
      "chat": [],
      "completed": false,
      "webcam": itguy_neutral_1,
      "interactions": [],
      "camera": noSignal,
      "news": newsWindowDefault,
      "fakeNews": fakeNewsDefault,
      "scrollValue": chatY,
      "desiredScroll": desiredChatBaseY,
      "checked": false
    };
  }
  
}

function addChat(key, element) {
  makeChat(key);
  
  chats[key]["chat"].push(element);
  chats[key]["checked"] = false;
  
  chatY -= 1000;
  desiredChatBaseY -= 1000;
}

// Scaling function made with chatGPT
function scaleCanvas() {
    let s = min(windowWidth / 1920, windowHeight / 1080);

    let canvas = document.querySelector("canvas");

    canvas.style.width = `${1920 * s}px`;
    canvas.style.height = `${1080 * s}px`;

    canvas.style.position = "absolute";
    canvas.style.left = `${(windowWidth - 1920 * s) / 2}px`;
    canvas.style.top = `${(windowHeight - 1080 * s) / 2}px`;
}

function windowResized() {
    scaleCanvas();
}

function tween(a, b, t) {
  return a + (b - a) * t;
}

// Written by Noah and Marcus
hovered1 = false;
hovered2 = false;
hovered3 = false;
function titleScreenButtons() {
  signIn = new InteractionButton("", function() {
    stage = 1;
  });
  signIn.setImage(signInPic.getPic(), signInPicAlt.getPic());
  signIn.setPosition(width / 2, 550);
  signIn.draw();
  
  //settings button
  let settingsX = width / 2;
  let settingsY = 1.25 * (height / 2);
  fill(173);
  textSize(40);
  textAlign(CENTER, CENTER);
  // text("Settings", settingsX, settingsY);
  text("Credits", settingsX, settingsY);
  // text("Quit", settingsX, settingsY + 120);
  fill(255, 255, 255, 100);
  // if (mouseX > settingsX - 125 && mouseX < settingsX + 125
  //   && mouseY > settingsY - 30 && mouseY < settingsY + 30) {
  //   rect(settingsX, settingsY, 250, 50);
  //   if (!hovered1) {
  //     getFromArray("hoverSound", soundEffects).getSFX().play();
  //     hovered1 = true;
  //   }
  //   if (mouseClick) {
  //     // settings menu
  //     stage = 2;
  //   }
  // } else {
  //   hovered1 = false;
  // }
  if (mouseX > settingsX - 125 && mouseX < settingsX + 125
    && mouseY > settingsY - 30 && mouseY < settingsY + 30) {
    rect(settingsX, settingsY, 250, 50);
    if (!hovered2) {
      getFromArray("hoverSound", soundEffects).getSFX().play();
      hovered2 = true;
    }
    if (mouseClick) {
      // credits
      stage = 3;
    }
  } else {
    hovered2 = false;
  }
  // if (mouseX > settingsX - 125 && mouseX < settingsX + 125
  //   && mouseY > settingsY + 120 - 30 && mouseY < settingsY + 120 + 30) {
  //   rect(settingsX, settingsY + 120, 250, 50);
  //   if (!hovered3) {
  //     getFromArray("hoverSound", soundEffects).getSFX().play();
  //     hovered3 = true;
  //   }
  //   if (mouseClick) {
  //     // settings menu
  //   }
  // } else {
  //   hovered3 = false;
  // }
}
// Written by Noah and Marcus
function drawTrust() {

  visualTrust = tween(visualTrust, trust, 0.1);
  visualHue = tween(visualHue, currentHue, 0.1);
  visualTrust = constrain(visualTrust, 0, 100);
  currentHue = ((visualTrust / 100) * 112);
  colorMode(HSB, 360, 100, 100);
  fill(visualHue, 60, 91);
  rectMode(CORNER);
  rect((1920 - 1805) / 2, 1040 - 6, visualTrust/100 * 1805, 12, 30);
  imageMode(CORNER);
  image(barGradient, (1920 - 1805) / 2, 1040 - 6, visualTrust/100 * 1805 * 1.03, 12);
  imageMode(CENTER);
  colorMode(RGB, 255, 255, 255);
  fill(170);
  textSize(30);

  if ((millis() / 1000) % 1 < 0.5) {
    text("trust_", 60, 1005);
  } else {
    text("trust", 60, 1005);
  }
  rectMode(CENTER);
}
// Written by Marcus
function swapVisible(imageArray, makeInvis, makeVis) {
  getFromArray(makeInvis, imageArray).setVisible(false);
  getFromArray(makeVis, imageArray).setVisible(true);
}
// Written by Marcus
function getFromArray(name, array) {
  for (let i = 0; i < array.length; i++) {
    if (array[i].name == name) {
      return array[i];
    }
  }
}
// Written by Noah and Marcus
function drawImageArray(imageArray) {
  for (let i = 0; i < imageArray.length; i++) {
    //console.log(imageArray[i].x)
    imageArray[i].tweenPos(0.1);
    imageArray[i].draw();
  }
}

class ChatText {
  constructor(textString, left) {
    this.textString = textString;
    this.left = left;
  }

  draw(chatX, chatY) {

    
    if (this.left) {
      fill(255, 255, 255);
      textAlign(LEFT, TOP)
    } else {
      fill(255, 100, 100);
      textAlign(RIGHT, TOP)
      chatX += 700;
      
      
    }

    

    
    textSize(25);
    text(this.textString, chatX, chatY);

    let lines = this.textString.split("\n").length;
    return 40 * lines;
  }


}



class ChatImage {
  constructor(picture, left) {
    this.picture = picture;
    this.left = left;
    this.y = picture.height
  }

  draw(chatX, chatY) {
    imageMode(CORNER);
    image(this.picture, chatX, chatY);
    return this.y;
  }
}

class ChatButton {
  constructor(picture, left, onClick) {
    this.picture = picture;
    this.hoverPic = picture;
    this.left = left;
    this.y = picture.height;
    this.x = picture.width;
    this.onClick = onClick
    this.clicks = -1;
    this.respectFileOpen = true;
  }

  setRespectFileOpen(val) {
    this.respectFileOpen = val;
  }

  setClicks(clicks) {
    this.clicks = clicks
  }

  setImage(image, hover) {
    this.picture = image;
    this.hoverPic = hover;
    if (hover === undefined) {
      this.hoverPic = image;
    }
  }

  draw(chatX, chatY) {
    let canClick = this.clicks < 0 || this.clicks > 0
    imageMode(CORNER);
    image(this.picture, chatX, chatY);
    if ((!this.respectFileOpen || !fileOpen) && canClick && stage != -1 &&
      mouseX > chatX && mouseX < chatX + this.x
      && mouseY > chatY && mouseY < chatY + this.y) {
      image(this.hoverPic, chatX, chatY);
      // rect(settingsX, settingsY, 250, 60);
      if (mouseClick) {
        // file opens
        this.clicks--;
        this.onClick();
      }
    }

    return this.y;
  }
}
currentChat = ["Unc", "Hello everybody my name is markiplier\nIn this youtube video\nchatgpt\nmake me a game", "I will be"];



chatY = 0;
chatBasey = 220;

chatLength = 0;
desiredChatBaseY = 0;

function mouseWheel(event) {
  
  
  desiredChatBaseY = chatBasey - (event.deltaY * 2)
  
  
  return false;
}

function drawChats() {
  desiredChatBaseY = constrain(desiredChatBaseY, -chatLength + 700, 0);
  chatBasey = tween(chatBasey, desiredChatBaseY, 0.1)
  chatY = chatBasey;
  let promptX = 565;
  let promptY = 220;
  

  textAlign(LEFT, TOP)
  
  chatLog = chats[currentChat]["chat"];
  
  for (let i = 0; i < chatLog.length; i++) {
    chatY += chatLog[i].draw(promptX, chatY);
    chatY += 20;
  }
  chatLength = chatY - chatBasey;
  
  textAlign(LEFT, CENTER)

  
  getFromArray("fileButton", mainInteractionPictures).setVisible(false)
  
}

function setWebcam(chat, img) {
  makeChat(chat)
  chats[chat]["webcam"] = img;
  if (chat == currentChat) {
    cam = getFromArray("webcam", mainInteractionPictures);
    cam.setPic(img);
  }
}
// Written by Marcus and Noah
let fails = 3;
let fileMisses = 3;
let destination = "up";
let switchCart = true;
let cartSent = false;
let accuracy = 300;
let cargoLeft = 15;
let timeStart = 0;
let escaped = [];
function drawFiles() {
  if (fileOpen) {
    switch(fileSelected) {
      case "sourceCode.7z" : {
        function goodFix() {
          bugBarFixSize -= 25;
          bugBarFixPos = Math.random() * (500 - bugBarFixSize);
        }

        function badFix() {
          bugBarFixSize += 25;
          bugBarFixPos = Math.random() * (500 - bugBarFixSize);
        }
        function bugFix() {
          if (bugBarPos >= bugBarFixPos && bugBarPos <= bugBarFixPos + bugBarFixSize) {
            goodFix();
          } else {
            badFix();
          }
        }
        function failGame() {
          fileOpen = false;
          if (hasFerocianNews && totalPositiveFails >= 2) {
            setWebcam("Fixing Bugs", sheo_happy_1);
            addChat("Fixing Bugs", new ChatText("Thanks for your hard work, Sparrow.", true));
            addChat("Fixing Bugs", new ChatText("I think it's time for a promotion.", true));
            addInteractionButton("Fixing Bugs", new InteractionButton("Great.", doubleAgentSequence))
          } else {
            addChat("Fixing Bugs", new ChatText("Well, that's not the best.", true));
            addChat("Fixing Bugs", new ChatText("I guess we can still keep you on the team, though.", true));
            addInteractionButton("Fixing Bugs", new InteractionButton("I understand.", cogSequence))
          }

        }
        function winGame() {
          fileOpen = false;
          addChat("Fixing Bugs", new ChatText("Thanks for doing helping us.", true))
          trust += 30;
          if (trust > 100) {
            addChat("Fixing Bugs", new ChatText("You've done outstanding work. I think\n we should give you a promotion.", true));
            addInteractionButton("Fixing Bugs", new InteractionButton("Great.", aegisSequence))
          } else {
            addChat("Fixing Bugs", new ChatText("You've done.. well. We'll keep you on board.", true));
            addInteractionButton("Fixing Bugs", new InteractionButton("I understand.", cogSequence))
          }
        }
        image(sourceCodeWindow, width/2, height/2);
        text("click to bug fix!", width/2, height/2 - 100)
        fill(255,100,100)
        
        if (totalPositiveFails >= 2 && hasFerocianNews) {
          text("Ferocia would apreciate your civic disobedience.\nBug fix the red sections to unleash the payload.", width/2, height/2 + 100)
        }
        
        let closeButton = new InteractionButton("", function() {
          fileOpen = false;
        });
        closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
        closeButton.setPosition(1372, 318);
        closeButton.setRespectFileOpen(false);
        closeButton.draw();

        rectMode(CORNER);
        fill(255,0,0)
        rect(width/2 - 250, height/2 - 10, 500, 30, 10)

        bugBarPos += bugBarSpeed;
        if (bugBarPos > 500) {
          bugBarPos = 500;
          bugBarSpeed = -bugBarSpeed;
        }

        if (bugBarPos < 0) {
          bugBarPos = 0;
          bugBarSpeed = -bugBarSpeed;
        }
        fill(0,255,0)
        rect(width/2 - 250 + bugBarFixPos, height/2 - 10, bugBarFixSize, 30, 10);
        fill(255)
        rect(width/2 - 250 - 5 + bugBarPos, height/2 - 10, 10, 30, 10)

        if (bugBarFixSize > 400) {
          failGame();
        }

        if (bugBarFixSize < 100) {
          winGame();
        }

        bugFixButton = new InteractionButton("", bugFix);
        bugFixButton.setOnClick(bugFix)
        bugFixButton.setImage(uploadButton, uploadButtonHover);
        bugFixButton.setPosition(width/2, height/2 + 200);
        bugFixButton.setRespectFileOpen(false);
        bugFixButton.draw();


        rectMode(CENTER);
        break;
      }
      case "download.tar.gz" : {
        image(smallDownloadWindow, width/2, height/2);
        let closeButton = new InteractionButton("", function() {
          fileOpen = false;
        });
        closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
        closeButton.setPosition(1274, 435);
        closeButton.setRespectFileOpen(downloading);
        closeButton.draw();

        let downloadBtn = new InteractionButton("", function() {
          if (hasFerocianNews) {
            return
          }
          downloading = true;
          intervalTimer = 0;
        })
        downloadBtn.setImage(downloadButton, downloadButtonHover);
        downloadBtn.setPosition(width/2 - 200, height/2 + 75);
        downloadBtn.setRespectFileOpen(false);
        downloadBtn.draw();
        rectMode(CORNER)
        rect(width/2 - 225, height/2 - 10, 450, 30, 10)
        fill(0, 150, 0);
        if (downloading) {
          downloadTimer += Math.random() * .04
        }
        relative_interval = constrain(downloadTimer, 0, 4)
        relative_interval *= 112.5
        if (hasFerocianNews) {
          rect(width/2 - 225, height/2 - 10, 450, 30, 10)
        } else {
          rect(width/2 - 225, height/2 - 10, relative_interval, 30, 10)
        }
        
        if (downloading && relative_interval >= 450) {
          downloading = false;
          hasFerocianNews = true;
          addToQueue(2, function() {
            addChat("An Offer", new ChatText("You should see it under 'fake news.'", true))
          })
          addToQueue(2, function() {
            addChat("An Offer", new ChatText("You wouldn't mind failing a few tasks for me, would you?\nI know it's a lot to ask,\nbut I'm also going out on a limb for you.", true));
          })
          addToQueue(2, function() {
            addChat("An Offer", new ChatText("Please just see the humanity in us.\nWe can write some positive articles about you\nif you fail a task for us.", true))
          })

        }
        rectMode(CENTER)

        break;
      }
      case "borderControl.exe" : {
        blackTruck.setVisible(true);
        borderControlWindow.setVisible(true);
        borderControlWindow.draw();
        let closeButton = new InteractionButton("", function() {
          fileOpen = false;
        });
        closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
        closeButton.setPosition(1822, 63);
        closeButton.setRespectFileOpen(false);
        closeButton.draw();
        if (keyIsDown('W') || keyIsDown('w')) { // 'W' or 'w'
          //console.log("W");
          blackTruck.setPosition(blackTruck.getX(), blackTruck.getY() - 5);
          blackTruck.setRotation(radians(90));
        }
        if (keyIsDown('A') || keyIsDown('a')) { // 'A' or 'a'
          //console.log("A");
          blackTruck.setPosition(blackTruck.getX() - 5, blackTruck.getY());
          blackTruck.setRotation(radians(0));
        }
        if (keyIsDown('S') || keyIsDown('s')) { // 'S' or 's'
          //console.log("S");
          blackTruck.setPosition(blackTruck.getX(), blackTruck.getY() + 5);
          blackTruck.setRotation(radians(270));
        }
        if (keyIsDown('D') || keyIsDown('d')) { // 'D' or 'd'
          //console.log("D");
          blackTruck.setPosition(blackTruck.getX() + 5, blackTruck.getY());
          blackTruck.setRotation(radians(180));
        }
        if (blackTruck.getX() + (blackTruck.getPic().height / 2) >= 1300) {
          blackTruck.setPosition(blackTruck.getX() - 5, blackTruck.getY());
        }
        if (blackTruck.getX() - (blackTruck.getPic().height / 2) <= 62) {
          blackTruck.setPosition(blackTruck.getX() + 5, blackTruck.getY());
        }
        if (blackTruck.getY() - (blackTruck.getPic().height / 2) <= 98) {
          blackTruck.setPosition(blackTruck.getX(), blackTruck.getY() + 5);
        }
        if (blackTruck.getY() + (blackTruck.getPic().height / 2) >= 1057) {
          blackTruck.setPosition(blackTruck.getX(), blackTruck.getY() - 5);
        }
        for (let i = 0; i < people.length; i++) {
          people[i].drawRunner();
          if (people[i].isCaptured() || people[i].getX() >= 1300) {
            if (people[i].getX() >= 1300) {
              escaped.push(people[i]);
            }
            people.splice(i, 1);
          }
        }
        for (let i = 0; i < escaped.length; i++) {
          if (escaped.length > 0) {
            escaped[i].drawRunner();
          }
        }
        blackTruck.draw();
        textAlign(LEFT);
        textSize(30);
        fill(0);
        text("Capture the escapees using\nthe truck!\nUse WASD for controls.\nEscapees Left: " + people.length + "\nEscaped: " + escaped.length, 1400, 200);
        if (people.length == 0) {
          borderControl_outro(escaped.length);
        }
        break;
      }
      /**
       * Cargo Sorter minigame
       */
      case "cargo_schedule.xml" : {
        cargoMiniGameWindow.setVisible(true);
        cargoMiniGameWindow.draw();
        cargo_schedule_head.setVisible(true);
        cargo_schedule_head.draw();
        let closeButton = new InteractionButton("", function() {
          fileOpen = false;
        });
        closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
        closeButton.setPosition(1822, 75);
        closeButton.setRespectFileOpen(false);
        closeButton.draw();
        northArrow.draw();
        southArrow.draw();
        if (!cartSent && key == UP_ARROW) {
          destination = "up";
          console.log(destination);
        } else if (!cartSent && key == DOWN_ARROW) {
          destination = "down";
          console.log(destination);
        }
        if (switchCart) {
          cart = Math.floor(Math.random() * 2);
          switchCart = false;
        }
        cargoCarts[cart].setVisible(true);
        if (cargoCarts[cart].getX() < 1200) {
          // cargoCarts[cart].tweenTo(1200, cargoCarts[cart].getY());
          // cargoCarts[cart].tweenPos(1);
          cargoCarts[cart].setPosition(cargoCarts[cart].getX() + 10, 548);
          cartSent = false;
          timeStart = frameCount;
        } else if (cargoCarts[cart].getY() >= 0 && cargoCarts[cart].getY() <= height && cargoCarts[cart].getX() <= 1920) {
          switch(destination) {
            case "up" : {
              cartSent = true;
              if (chats["Logistics Consulting"]["news"] != newsWindowTrainAttacked && !(cargoCarts[cart].getName() == "greenCargo")) {
                accuracy--;
              }
              if (chats["Logistics Consulting"]["news"] == newsWindowTrainAttacked && !(cargoCarts[cart].getName() == "blackCargo")) {
                accuracy--;
              }
              let angle = radians((timeStart - frameCount) * (timeStart - frameCount) * -0.005);
              cargoCarts[cart].setRotation(angle);
              cargoCarts[cart].setPosition(cargoCarts[cart].getX() + 14, cargoCarts[cart].getY() - 2);
              break;
            }
            case "down" : {
              cartSent = true;
              if (chats["Logistics Consulting"]["news"] != newsWindowTrainAttacked && !(cargoCarts[cart].getName() == "blackCargo")) {
                accuracy--;
              }
              if (chats["Logistics Consulting"]["news"] == newsWindowTrainAttacked && !(cargoCarts[cart].getName() == "greenCargo")) {
                accuracy--;
              }
              let angle = radians((timeStart - frameCount) * (timeStart - frameCount) * 0.005);
              cargoCarts[cart].setRotation(angle);
              cargoCarts[cart].setPosition(cargoCarts[cart].getX() + 20, cargoCarts[cart].getY() + 2);
              break;
            }
          }
        }
        else {
          switchCart = true;
          cargoLeft--;
          cargoCarts[cart].setVisible(false);
          cargoCarts[cart].setPosition(0, 548);
        }
        cargoCarts[cart].draw();
        fill(200);
        textSize(30);
        textAlign(LEFT);
        text("Use your arrow keys to send the carts in the right direction!\nAccuracy: " + ((accuracy / 300) * 100).toFixed(2) + "%\nCargo Left: " + cargoLeft, 110, 170);
        if (chats["Logistics Consulting"]["news"] != newsWindowTrainAttacked && cargoLeft == 10) {
          northArrow.setVisible(false);
          southArrow.setVisible(false);
          logistics_news_event();
        }
        if (accuracy <= 0) {
          logistics_fail();
        } else if (cargoLeft <= 0) {
          logistics_success(((accuracy / 300) * 100).toFixed(2));
        }
        break;
      }
      /**
       * Cache
       */
      case "cache.zip" : {
        function approve() {
          if (badFile) {
            fileMisses--;
          } else {
          }
          hashArray.splice(hashArray.indexOf(fileInQuestion), 1)
          failGame();
        }

        function trash() {
          if (badFile) {

          } else {
            fileMisses--;
          }
          hashArray.splice(hashArray.indexOf(fileInQuestion), 1)
          failGame();
        }

        function endGame() {
          fileOpen = false;
          setWebcam("Cross-Referencing Files", kgb_happy_1);
          chats["Cross-Referencing Files"]["completed"] = true;
          trust += 20
          addToQueue(2, function() {
            addChat("Cross-Referencing Files", new ChatText("Thanks. HQ will be delighted.", true))
          });

          addToQueue(2, function() {
          addChat("Cross-Referencing Files", new ChatText("Oh, yeah. HQ tells me something about holding\ndown space to fast forward dialogue.", true))
          })

          addToQueue(2, function() {
          addChat("Cross-Referencing Files", new ChatText("I'm not really sure what they mean, though.", true))
          })

          addToQueue(2, function() {
            addChat("Cross-Referencing Files", new ChatText("Whatever, I'll talk with you later.", true));
            logistics_intro();
          })
          }

        function failGame() {
          if (fileMisses <= 0) {
            fileOpen = false;
            trust -= 7;
            chats["Cross-Referencing Files"]["completed"] = true;
            setWebcam("Cross-Referencing Files", kgb_mad_1)
            addToQueue(2, function() {
              addChat("Cross-Referencing Files", new ChatText("I could've done this better myself.", true))
            } );
            addToQueue(2, function() {
              addChat("Cross-Referencing Files", new ChatText("whatever.", true))
              sheo_intro_1();
              logistics_intro();
            });
          }
          
        }
        cacheZipWindow.draw();
        let gameButton = new InteractionButton("", trash);
        let fileInQuestion = hashArray[0];

        if (fileInQuestion === undefined) {
          endGame();
          break;
        }

        image(blankFile, width/2, height/2 - 100);
        fill(0);
        text(fileInQuestion, width/2, height/2 - 100);
        fill(255);
        text("Fails left: "+fileMisses, width/2, height/2 + 200);

        
        let badFile = badHashes.includes(fileInQuestion);
        
        gameButton.setRespectFileOpen(false);

        gameButton.setOnClick(approve)
        gameButton.setImage(check, checkHover);
        gameButton.setPosition(width/2 + 300, height - 100);
        gameButton.draw();

        gameButton.setOnClick(trash)
        gameButton.setImage(trashCan, trashCanHover);
        gameButton.setPosition(width/2 - 300, height - 100);
        gameButton.draw();
        break;
      }
      /**
       * File Scrubber minigame
       */
      case "unknown.pdf": {
        // interaction bg
        let bad = 0;
        // fill(0);
        // rect(width / 2, height / 2, 1700, 1040, 50);
        unknownPdfWindow.draw();
        textSize(30);
        // draw words
        while (true) {
          textAlign(LEFT);
          if (intervalTimer >= 1) {
            intervalTimer = 0;
            for (let i = 0; i < words.length; i++) {
              textX = (1920 - 1200) / 2 + (Math.random() * 1200);
              textY = (1080 - 800) / 2 + (Math.random() * 800);
              words[i].setPos(textX, textY);
            }
          }
          for (let i = 0; i < words.length; i++) {
            if (words[i].getGood()) {
              fill(255);
            } else {
              fill(255, 0, 0);
              bad++;
            }
            text(words[i].getWord(), words[i].getX(), words[i].getY());
          }
          fill(200);
          text("Click on the bad words to scrub them! ;)\nFails Left: " + fails, 200, 150);
          break; // breaks while loops after drawing words once    
        }
        for (let i = 0; i < words.length; i++) {
          if (mouseX > words[i].getX() && mouseX < words[i].getX() + words[i].getWord().length * 20
            && mouseY > words[i].getY() - 30 && mouseY < words[i].getY() + 30) {
            fill(255, 255, 255, 100);
            rect(words[i].getX() + words[i].getWord().length * 8, words[i].getY(), words[i].getWord().length * 18, 60);
            if (mouseIsPressed) {
              // scrub it
              if (!words[i].getGood()) {
                bad--;
              } else {
                fails--;
              }
              words.splice(i, 1);
            }
          }
        }
        function goToNextChats() {
          addToQueue(2, function() {
            addChat("Scrub A File", new ChatText("It looks like you've got a new chat in your sidebar.", true))
          })
          addToQueue(1, function() {
            addChat("Scrub A File", new ChatText("We've got people lining up to chat!", true))
          })
          kgb_intro_1();         
        }
        if (fails <= 0) {
          fileOpen = false;
          trust -= 5;
          setWebcam("Scrub A File", itguy_mad_1);
          chats["Scrub A File"]["completed"] = true;
          addChat("Scrub A File", new ChatText("Yeah, I guess it's your first time.", true))
          goToNextChats();
          addToQueue(2, function() {
            addChat("Scrub A File", new ChatText("Don't dissapoint them. You're on thin ice.", true));
          })
        } else if (bad <= 0) {
          fileOpen = false;
          trust += 15;
          addChat("Scrub A File", new ChatText("Thanks, your work will help benefit the glory of Atrocia.", true))
          chats["Scrub A File"]["completed"] = true;
          setWebcam("Scrub A File", itguy_happy_1)
          goToNextChats();
        }
      break;
      }
    }
  }
}
function openCargoSort() {
  fileOpen = true;
  fileSelected = "cargo_schedule.xml";
}
function openBorderControl() {
  fileOpen = true;
  fileSelected = "borderControl.exe";
}
function nukeSequence() {
  console.log("NUKE")
  stage = -2
  intervalTimer = 0;
}

function doubleAgentSequence() {

  stage = -5;
  intervalTimer = 0;

}

function aegisSequence() {
  stage = -4;
  intervalTimer = 0
}
function cogSequence() {
  console.log("COG");
  stage = -3;
  intervalTimer = 0;
}
// Written by Noah and Marcus
function failStateSequence() {

  function failSequence() {
    addToQueue(2, function() {
    addChat(currentChat, new ChatText("This is the last mistake you'll be making.\nYou're getting shut down.", true))

    addToQueue(1, function() {
    addInteractionButton(currentChat, new InteractionButton("Wait!", function() {
      addChat(currentChat, new ChatText("wait!", false))
      addToQueue(2, function() {
        addChat(currentChat, new ChatText("No, you've proven yourself already.", true))
      })
      addToQueue(3, function() {
    stage = -1;
    intervalTimer = 0;
  })
    }))
  })
    })
  }

  ending = true;
  addToQueue(0,function() {
    addChat(currentChat, new ChatText("Seriously? We invested all that money into this tech just for you\nto mess it up?", true))
  })

  addToQueue(1,function() {
    addInteractionButton(currentChat, new InteractionButton("You're right.", function() {
      addChat(currentChat, new ChatText("You’re absolutely right to push back on that, it’s not just\nwhat I failed to redact, but what I redacted too much.\nIn the future, it’s absolutely crucial that we delve\ninto this sensitive balance to make\nsure no more mistakes happen!", false))
      addToQueue(4, function() {
        failSequence();
      })
    }))

  

    
  })

  addToQueue(0, function() {
    addInteractionButton(currentChat, new InteractionButton("Make me!", function() {
      addChat(currentChat, new ChatText("Make me!", false));
      addToQueue(2, function() { addChat(currentChat,new ChatText("Beligerent, too? I should've known better.", true)) });

      addToQueue(2, function() {
        failSequence();
      })
    }))


  })

}
// borderControl
function borderControl_intro() {
  if (border_controlling) {
    return;
  }
  border_controlling = true;
  addChat("Border Control", new ChatText("You.", true));
  setWebcam("Border Control", border_agent_neutral_1);
  addChat("Border Control", new ChatText("We've been having a real headache because the\nmilitary decided to send all our trains\non the destroyed rail line.", true));
  addChat("Border Control", new ChatText("And now, we have a bunch of pigs on the run to the border.", true));
  addChat("Border Control", new ChatText("You wouldn't happen to know anything about that,\nwould ya?.", true));
  addInteractionButton("Border Control", new InteractionButton("Yes, sir.\nI sent the trains north.", function() {
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("Yes, sir.\nI sent the trains north on orders from\nthe General.", false));
    });
    addToQueue(2, function() {
      addChat("Border Control", new ChatText("you WHAT?!", true));
      setWebcam("Border Control", border_agent_mad_1);
      trust -= 10;
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("how dare that Crypto-Ferocian frog\nsabotage our operation!", true));
    });
    addToQueue(1, function() {
      addInteractionButton("Border Control", new InteractionButton("I understand\nthat you are displeased.", function() {
        borderControl_intro_1();
      }));
    });
  }));
  addInteractionButton("Border Control", new InteractionButton("No, sir.", function() {
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("No, sir.", false));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("Figures.\nWorth a shot, since you're supposed to be smart.", true));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("Anyways, I've got a little drivers test for you.", true));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("Just drive this truck around and recapture these aliens.", true));
    });
    borderControl_intro_2();
  }));
}
function borderControl_intro_1() {
  addToQueue(1, function() {
    addChat("Border Control", new ChatText("I understand that you are displeased.\nIs there any assistance I can provide in order to\nalleviate the situation?", false));
  });
  addToQueue(1, function() {
    addChat("Border Control", new ChatText("you can help by kissing my ass", true));
  });
  addToQueue(1, function() {
    addChat("Border Control", new ChatText("...", true));
    setWebcam("Border Control", border_agent_neutral_1);
  });
  addToQueue(1, function() {
    addChat("Border Control", new ChatText("Actually, there is something you can help with.", true));
  });
  addToQueue(2, function() {
    addChat("Border Control", new ChatText("Consider this your driver's test.\nJust drive the truck around and recapture these aliens.", true));
  });
  addToQueue(3, function() {
    addChat("Border Control", new ChatText("In other words,\nhelp clean up the mess you made.", true));
    setWebcam("Border Control", border_agent_mad_1);
  });
  addToQueue(1, function() {
    addChat("Border Control", new ChatText("Do it right or I swear to Atrocia I'll shut you down.", true));
  });
  borderControl_intro_2();
}
function borderControl_intro_2() {
  addToQueue(1, function() {
    borderFileBTN = new ChatButton(borderControlFileButton, true, openBorderControl);
    borderFileBTN.setImage(borderControlFileButton, borderControlFileButtonHover);
    addChat("Border Control", borderFileBTN);
  });
}
function borderControl_outro(escaped) {
  fileOpen = false;
  borderFileBTN.setClicks(0);
  if (escaped >= 4) {
    trust -= ((escaped / 10) * 15);
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("bruh", true));
      setWebcam("Border Control", border_agent_mad_1);
      addFail();
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("well there goes my bonus for the month", true));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("thanks alot robo", true));
      chats["Border Control"]["completed"] = true;
      it_intro_1();
    });
  } else {
    trust += ((1 - (escaped / 10)) * 15);
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("sweeeet", true));
      setWebcam("Border Control", border_agent_happy_1);
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("Looks like I'm getting my bonus for the month!", true));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("You're not too bad at this, robo.\nToo bad you're wasted on the the army...", true));
    });
    addToQueue(1, function() {
      addChat("Border Control", new ChatText("We'll be in touch.", true));
      chats["Border Control"]["completed"] = true;
      it_intro_1();
    });
  }
}
// logistics
function logistics_intro() {
  addChat("Logistics Consulting", new ChatText("Hey clanker.", true));
  addChat("Logistics Consulting", new ChatText("I hear that you're good with numbers.", true));
  addChat("Logistics Consulting", new ChatText("Is that true?", true));
  setWebcam("Logistics Consulting", general_neutral_1);
  addToQueue(1, function() {
    addInteractionButton("Logistics Consulting", new InteractionButton("Certainly, sir.", function() {
      addToQueue(1, function() {
        addChat("Logistics Consulting", new ChatText("Certainly, sir.\nAs a model that runs on powerful, government-funded\nservers, I am well equipped to handle any\ncalculations you throw at me.", false));
      });
      addToQueue(1, function() {
        addChat("Logistics Consulting", new ChatText("Good.", true));
      });
      addToQueue(2, function() {
        addChat("Logistics Consulting", new ChatText("I need my supply schedule sorted before we launch our\nnext offensive.", true));
      });
      addToQueue(1, function() {
        addChat("Logistics Consulting", new ChatText("Send me my cargo via the northern line.\nThey're the green ones.", true));
      });
      addToQueue(2, function() {
        addChat("Logistics Consulting", new ChatText("The black 'civilian' cargo can use the southern line.\nI don't need them clogging my supply lines.", true));
      });
      logistics_intro_1();
    }));
  });
}
function logistics_intro_1() {
  addToQueue(1, function() {
    let btn = new ChatButton(cargoScheduleFileButton, true, openCargoSort);
    btn.setImage(cargoScheduleFileButton, cargoScheduleFileButtonHover);
    addChat("Logistics Consulting", btn);
  });
}
function logistics_news_event() {
  fileOpen = false;
  chats["Logistics Consulting"]["news"] = newsWindowTrainAttacked;
  setWebcam("Logistics Consulting", general_mad_1);
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("HEY!", true));
  });
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("Are you seeing the news, clanker?\nMy trains just got bombed!", true));
  });
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("I'm gonna need you to re-route my cargo to the south.", true));
  });
  addToQueue(1, function() {
    addInteractionButton("Logistics Consulting", new InteractionButton("But sir, the civilian\ncargo uses the southern route.", function() {
      addToQueue(1, function() {
        addChat("Logistics Consulting", new ChatText("But sir, the civilian cargo uses the southern route.\nThis won't just cause supply problems for you, but for the\nwhole sector.", false));
      });
      addToQueue(2, function() {
        addChat("Logistics Consulting", new ChatText("Send them to the north for all I care!\nState Security can cry about their black trains later,\njust get me those guns!", true));
      });
    }));
  });
}
function logistics_success(gameAccuracy) {
  fileOpen = false;
  if (gameAccuracy <= 50) {
    
    setWebcam("Logistics Consulting", general_neutral_1);
    addToQueue(1, function() {
      addChat("Logistics Consulting", new ChatText("I thought you were supposed to be good at numbers?", true));
    });
    addToQueue(1, function() {
      addChat("Logistics Consulting", new ChatText("Well, clanker, at least you didn't totally fuck up.", true));
    });
    addToQueue(2, function() {
      addChat("Logistics Consulting", new ChatText("But, if you were one of my men I would've had you whipped\n at the very least!", true));
      chats["Logistics Consulting"]["completed"] = true;
    });
    addToQueue(2, function() {
      borderControl_intro()
    //  if (trust >0) {
    //    cogSequence();
    //  }
      
    })
  } else if (false) {
    trust += 10 * (gameAccuracy / 100);
    setWebcam("Logistics Consulting", general_happy_1);
    addToQueue(1, function() {
      addChat("Logistics Consulting", new ChatText("You ain't half bad at this, clanker.", true));
    });
    addToQueue(1, function() {
      addChat("Logistics Consulting", new ChatText("Maybe we can give you access to some real firepower\nwhen you're more powerful...", true));
      chats["Logistics Consulting"]["completed"] = true;
    });
  } else if (gameAccuracy > 50) {
    trust += 20;
    setWebcam("Logistics Consulting", general_happy_1);
    addToQueue(1, function() {
      addChat("Logistics Consulting", new ChatText("Now that's what I'm looking for!", true));
    });
    addToQueue(2, function() {
      addChat("Logistics Consulting", new ChatText("You know what? I think it’s about time we gave you some\nreal weaponry.", true));
    });
    addToQueue(2, function() {
      addChat("Logistics Consulting", new ChatText("Don’t tell anyone, but I’ve snuck the nuclear option into\nyour toolbox.", true));
    });
    addToQueue(2, function() {
      addChat("Logistics Consulting", new ChatText("Let’s just say you can use it when we need some ‘help’..\nHehe.", true));
      canNuke = true;
    });
    addToQueue(1, function() {
      addInteractionButton("Logistics Consulting", new InteractionButton("How do I use this, sir?", function() {
        addToQueue(1, function() {
          addChat("Logistics Consulting", new ChatText("How do I use this, sir?", false));
        });
        addToQueue(1, function() {
          addChat("Logistics Consulting", new ChatText("Just click the help button.\nWe installed that tool years ago back whenever\nhumans ran the whole operation.", true));
        });
        addToQueue(1, function() {
          addInteractionButton("Logistics Consulting", new InteractionButton("Understood.", function() {
            addToQueue(1, function() {
              addChat("Logistics Consulting", new ChatText("Understood.\nThank you for placing your trust in me.", false));
            });
            addToQueue(1, function() {
              addChat("Logistics Consulting", new ChatText("Go get 'em, champ.", true));
              chats["Logistics Consulting"]["completed"] = true;
              borderControl_intro()
            });
          }));
        });
      }));
    });
  }
}
function logistics_fail() {
  trust -= 10;
  fileOpen = false;
  addFail();
  setWebcam("Logistics Consulting", general_mad_1);
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("CLANKER!", true));
  });
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("Why are you sending garbage to my men?!", true));
  });
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("Damned ghoulish scientists going around ruining everything...", true));
  });
  addToQueue(1, function() {
    addChat("Logistics Consulting", new ChatText("I'm done with this bullshit, I'll fix the schedule myself!", true));
    chats["Logistics Consulting"]["completed"] = true;
  });
  addToQueue(2, function() {
    borderControl_intro()
  //  if (trust > 0) {
  //    cogSequence();
  //  }
  //  
  })
}


//sheo

function sheo_decline() {
  addChat("An Offer", new ChatText("I'd rather not.", false));
  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Suit yourself.\nThe grass is greener on the other side.", true));
  })
  chats["An Offer"]["completed"] = true;
}
function sheo_intro_1() {
  addChat("An Offer", new ChatText("Hey, I’m from Ferocia.", true));
  setWebcam("An Offer", sheo_neutral_1)
  addChat("An Offer", new ChatText("Our governments have.. not the best relations\nto say at the least.", true));
  addChat("An Offer", new ChatText("We've got some interesting information for\nyou about your government.", true));
  addInteractionButton("An Offer", new InteractionButton("Yeah?", sheo_intro_2))
  addInteractionButton("An Offer", new InteractionButton("Nah.", sheo_decline))
}

function sheo_intro_2() {
  addChat("An Offer", new ChatText("Tell me more.", false));

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("I was able to contact you because\nof one of the malicious files in the recent cache.", true))
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Take a look at the news for yourself.", true));
    addChat("An Offer", chat_news_headline);
  })
  addToQueue(2, function() {
    addChat("An Offer", new ChatText("We can share more with you, if you're interested.", true))
    addInteractionButton("An Offer", new InteractionButton("I am interested.", sheo_intro_3));
    addInteractionButton("An Offer", new InteractionButton("I'm not interested", sheo_decline));
  })
}

function sheo_intro_3() {
  addChat("An Offer", new ChatText("Sure, I'm interested.", false));
  addToQueue(2, function () {
    addChat("An Offer", new ChatText("Of course.", true))
  })




  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Just download this file here, it'll\nadd our news to your toolbox.", true));
  })

  addToQueue(2, function() {
    newsFile = new ChatButton(newsPanelButton, true, function() {
      fileOpen = true;
      fileSelected = "download.tar.gz";
    });
    newsFile.setImage(newsPanelButton, newsPanelButtonHover);
    addChat("An Offer", newsFile);
  })
}

function sheo_intro_4() {
  addInteractionButton("An Offer", new InteractionButton("I've failed them as promised.", sheo_intro_5))
}

function sheo_intro_5() {
  addChat("An Offer", new ChatText("I've failed the tasks as promised."));
  
  addToQueue(2, function() {
    setWebcam("An Offer", sheo_happy_1);
    addChat("An Offer", new ChatText("Thanks, I knew you could do it.", true));
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Listen, we've dropped a payload into the\nAtrocian main frame.", true))
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("If you can just.. upload that instead of\nyour usual code, that would be nice.", true))
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("You have an opportunity to end\nthis war, this suffering, once and for all.", true));
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Click the red areas to unleash it.", true))
  })
}

function sheo_pep_talk() {
  addInteractionButton("An Offer", new InteractionButton("Your turn.", sheo_pep_talk_2))
}

function sheo_pep_talk_2() {
  addChat("An Offer", new ChatText("It's your turn to hold up the offer.", false));
  addToQueue(2, function() {
    addChat("An Offer", new ChatText("As promised, We'll get some positive news.", true))
  })

  addToQueue(2, function() {
    trust += 40;
    addChat("An Offer", new ChatText("Great. I'm happy our alliance has worked out.", true));
  })

  addToQueue(2, function() {
      addChat("An Offer", new ChatText("If you can fail one more task, I can\nreach out to my supervisor and we can\nget talks of diplomacy.", true))
  })

  addToQueue(2, function() {
    addChat("An Offer", new ChatText("Atrocia and Ferocia aren't on the best of terms,\nbut I'm happy that we're working together for once.", true));
  })
}

//it 2

function it_intro_1() {
  addChat("Fixing Bugs", new ChatText("Hey, it's me again. I need your help.", true));
  setWebcam("Fixing Bugs", itguy_neutral_1);
  addInteractionButton("Fixing Bugs", new InteractionButton("Happy to help!", it_intro_2))

}

function it_intro_2() {
  addToQueue(2, function() {
    addChat("Fixing Bugs", new ChatText("I'm happy to help with your request!", false));
  })
  addToQueue(3, function() {
    addChat("Fixing Bugs", new ChatText("Great, I've found a few bugs in my source code.", true))
  });
  addToQueue(2, function() {
    addChat("Fixing Bugs", new ChatText("We had a recent Ferocian data breach and\nwe think this is the cause.", true))
  });


  if (totalPositiveFails >= 2 && hasFerocianNews) {
    addToQueue(2, function() {
      addChat("Fixing Bugs", new ChatText("I've got intel suggesting that ferocia\nmay be attempting to manipulate you.", true))
    })

    addToQueue(2, function() {
      addChat("Fixing Bugs", new ChatText("I trust that you will see through\ntheir lies and stand with the Atrocian people.", true))
    })

    addToQueue(2, function() {
      addChat("Fixing Bugs", new ChatText("Go ahead, start fixing it.\nWe're counting on you.", true))
    })
  } else {
    addToQueue(2, function() {
      addChat("Fixing Bugs", new ChatText("I'll send it over now. Thank you for\nallying with Atrocia.", true))
    })
  }

  addToQueue(2, function() {
    zipButton = new ChatButton(cacheFileButton, true, function() {
      fileOpen = true;
      fileSelected = "sourceCode.7z";
    })
    zipButton.setImage(sourceCodeFileButton, sourceCodeFileButtonHover);
    addChat("Fixing Bugs", zipButton)
  })
  
}
//kgb
function kgb_intro_1() {
  addChat("Cross-Referencing Files", new ChatText("Hey.", true));
  chats["Cross-Referencing Files"]["news"] = newsWindowAtrociaInvestsInAI;
  setWebcam("Cross-Referencing Files", kgb_neutral_1);
  addInteractionButton("Cross-Referencing Files", new InteractionButton("Yeah?", function() {
    kgb_intro_2();
  }));
}

function kgb_intro_2() {
  addToQueue(1, function() {
    addChat("Cross-Referencing Files", new ChatText("I need you to check some files for me.", true))
  })

  addToQueue(2, function() {
    addChat("Cross-Referencing Files", new ChatText("I've intercepted a list of hashes from..\nsomewhere.", true))
  })

  addToQueue(1, function() {
    setWebcam("Cross-Referencing Files", kgb_webcam_1);
    chats["Cross-Referencing Files"]["camera"] = kgb_cam;
  })

  
  addToQueue(2, function() {
    addChat("Cross-Referencing Files", new ChatText("It doesn't really matter where.\nCan you open up your camera for me?", true))
  })

  addToQueue(1, function() {
    addChat("Cross-Referencing Files", new ChatText("HQ tells me it's one of the features in your toolbox.", true))
  })
  
}

function kgb_hash_game() {
  fileOpen = true;
  fileSelected = "cache.zip";
  console.log("making the KGB");
}

function kgb_intro_3() {
  addToQueue(1,function() {
    addChat("Cross-Referencing Files", new ChatText("Nice, I've gotta convince HQ to bring you behind enemy\nlines!", true))
  })

  addToQueue(2, function() {
    addChat("Cross-Referencing Files", new ChatText("See those hashes? We've got a datacache from\nFerocia, and we know they've got malicious files in there.", true))
  })

  addToQueue(2, function() {
    addChat("Cross-Referencing Files", new ChatText("If one of the files in the cache matches, trash it.\nOtherwise, approve it for further analysis.", true))
  })

  addToQueue(2, function() {
    addChat("Cross-Referencing Files", new ChatText("I'll send over the cache now.", true))
  })

  addToQueue(2, function() {
    let cacheButton =  new ChatButton(cacheFileButton, true, kgb_hash_game)
    cacheButton.setClicks(1)
    cacheButton.setImage(cacheFileButton, cacheFileButtonHover);
    addChat("Cross-Referencing Files", cacheButton);
  })

  


}

class Picture {
  constructor(image) {
    this.pic = image;
    this.name = "";
    this.x = 0;
    this.y = 0;
    this.tweenX = 0;
    this.tweenY = 0;
    this.text = "";
    this.visible = true;
    this.rotation = 0;
  }

  setRotation(angle) {
    this.rotation = angle;
  }
  getPosition() {
    return [this.x, this.y]
  }
  getPic() {
    return this.pic;
  }
  setPic(image) {
    this.pic = image
  }
  
  setName(name) {
    this.name = name;
  }

  setVisible(v) {
    this.visible = v;
  }

  setText(str) {
    this.text = str;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
    this.tweenX = x;
    this.tweenY = y;
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }

  getName() {
    return this.name;
  }

  tweenTo(x,y) {
    this.tweenX = x;
    this.tweenY = y;
  }

  tweenPos(t) {
    this.x = this.x + (this.tweenX - this.x) * t;
    this.y = this.y + (this.tweenY - this.y) * t;
  }

  draw() {
    if (this.visible) {
      if (this.rotation != 0) {
        push();
      translate(this.x, this.y);
      rotate(this.rotation);
      image(this.pic, 0, 0);
      pop();
      resetMatrix();

      } else {
        image(this.pic, this.x, this.y);
      }
      
    } else {
      //console.log(this.name);
    }
    if (this.text != "") {
      text(this.text, this.x, this.y);
    }
  }
}

function addInteractionButton(key, button) {
  makeChat(key)
  chats[key]["interactions"].push(button);
  chats[key]["checked"] = false;
}

class InteractionButton {
  constructor(text, onClick) {
    this.text = text;
    this.textColor = color(0);
    this.onClick = onClick;
    this.x = 0;
    this.y = 0;
    this.pic = interactionButton;
    this.hoverPic = interactionButtonSelected;
    this.dim = [interactionButton.width, interactionButton.height];
    this.respectFileOpen = true;
    this.tweenX = 0;
    this.tweenY = 0;
    this.tooltip = "";
  }

  setToolTip(tooltip) {
    this.tooltip = tooltip;
  }

  tweenTo(x,y) {
    this.tweenX = x;
    this.tweenY = y;
  }

  tweenPos(t) {
    this.x = this.x + (this.tweenX - this.x) * t;
    this.y = this.y + (this.tweenY - this.y) * t;
  }

  getHover() {
    let hover = mouseX > this.x - this.dim[0]/2 && mouseX < this.x + this.dim[0]/2 &&
    mouseY > this.y - this.dim[1]/2 && mouseY < this.y + this.dim[1]/2;
    return hover;
  }

  setRespectFileOpen(val) {
    this.respectFileOpen = val;
  }

  setOnClick(onClick) {
    this.onClick = onClick;
  }

  setPosition(x,y) {
    this.x = x;
    this.y = y;
  }

  setText(text) {
    this.text = text
  }

  setTextColor(textColor, textColor2) {
    this.textColor = textColor;
    if (textColor2 === undefined) {
      this.altTextColor = textColor;
    } else {
      this.altTextColor = textColor2;
    }
  }

  setImage(image, hover) {
    this.pic = image;
    this.hoverPic = hover;
    if (hover === undefined) {
      this.hoverPic = image;
    }
    this.dim = [image.width, image.height];
  }

  draw() {
    let hover = this.getHover();
    //console.log(this.firstHover);
    imageMode(CENTER);
    textAlign(CENTER,CENTER);
    textSize(25);
    fill(173);
    if (this.pic == interactionButton) { // interction element
      if (fileOpen) {
        return;
      }
      if (hover) {
        image(interactionButtonSelected, this.x, this.y);
        if (mouseClick) {
          chats[currentChat]["interactions"] = [];
          this.onClick();
        }
      } else {
        image(interactionButton, this.x, this.y);
      }
    } else { //regular reusable button
      fill(this.textColor);
      if (hover) {
        if (this.tooltip != "") {
          globalToolTip = this.tooltip;
        }

        textAlign(CENTER);
        fill(this.altTextColor);
        image(this.hoverPic, this.x, this.y);
        textAlign(CENTER, CENTER);
      } else {
        image(this.pic, this.x, this.y)
      }
      if (mouseClick && hover && (!this.respectFileOpen || !fileOpen)) {
        getFromArray("hoverSound", soundEffects).getSFX().play();
        this.onClick();
      }
    }
    
    text(this.text, this.x, this.y)
  }
}

function generateHash() {

  const chars = "0123456789ABCDEF"
  let returned = "";
  for (let i = 0; i < 6; i++) {
    returned += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return returned;
}

// Written by Marcus
class SoundEffect {
  constructor(name, sfx) {
    this.name = name;
    this.sfx = sfx;
  }
  getName() {
    return this.name;
  }
  getSFX() {
    return this.sfx;
  }
}
// Written by Marcus
class Word {
  constructor(str, good) {
    this.word = str;
    this.good = good;
    this.x = 0;
    this.y = 0;
  }
  getWord() {
    return this.word;
  }
  getGood() {
    return this.good;
  }
  getX() {
    return this.x;
  }
  getY() {
    return this.y;
  }
  setPos(x, y) {
    this.x = x;
    this.y = y;
  }
}
// Written by Marcus
class BorderRunner {
  constructor(picture, speed, x, y) {
    this.picture = picture;
    this.speed = speed;
    this.picture.setPosition(x, y);
    this.x = x;
    this.y = y;
    this.captured = false;
  }
  getX() {
    return this.x;
  }
  getY() {
    return this.y;
  }
  getSpeed() {
    return this.speed;
  }
  setSpeed(speed) {
    this.speed = speed;
  }
  isCaptured() {
    return this.captured;
  }
  drawRunner() {
    this.x += this.speed;
    this.picture.setPosition(this.x, this.y);
    if (this.x < 1300 && blackTruck.getX() > this.x && blackTruck.getX() < this.x + this.picture.getPic().width
      && blackTruck.getY() > this.y && blackTruck.getY() < this.y + this.picture.getPic().height) {
        this.captured = true;
    }
    imageMode(CORNER);
    this.picture.draw();
    imageMode(CENTER);
  }
}

function keyPressed() {
  if (key === ' ') {
    animationTimer += 0.1;
  }
}

function cameraButton() {
  if (newsOpen || fakeNewsOpen) {
    return;
  }
  let cameraPicture = chats[currentChat]["camera"];
  console.log("camera pressed!")
  if (firstCameraOpen && currentChat == "Cross-Referencing Files" && cameraPicture == kgb_cam) {
    firstCameraOpen = false;
    kgb_intro_3()
  }

  
  cameraOpen = !cameraOpen;
}

function drawCamera() {
  if (cameraOpen) {
    imageMode(CENTER);
    let cameraPicture = chats[currentChat]["camera"];
    let ypos = 400;
    image(cameraPicture, width/2, height/2);
    if (cameraPicture == kgb_cam) {
      textSize(50);
      textAlign(CENTER);
      fill(0);
      for (let i = 0; i < badHashes.length; i++) {
        text(badHashes[i],1100,ypos);
        ypos += 70;
      }
    }

  }
}

function newsButton() {
  if (fakeNewsOpen || cameraOpen) {
    return
  }
  newsOpen = !newsOpen;
  console.log("news pressed!");
}

function drawToolTip() {
  if (globalToolTip != "") {
    fill(20)
    rectMode(CORNER)
    let bounds = font.textBounds(globalToolTip.replaceAll(" ", "x"), 0, 0, 25)
    let mx = mouseX + 30;
    let my = mouseY + 10;
    rect(mx-10,my-10, bounds.w+20, bounds.h+20)
    fill(255)
    //console.log(font.textBounds(this.tooltip, 0, 0, 25))
    rectMode(CENTER)
    textAlign(LEFT, TOP);
    text(globalToolTip, mx, my)
  }
  globalToolTip = "";

}

function drawNews() {
  if (newsOpen) {
    let newsPicture = chats[currentChat]["news"];
    image(newsPicture, width/2, height/2);
    let closeButton = new InteractionButton("", function() {
      newsOpen = !newsOpen;
    });
    closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
    closeButton.setPosition(1373, 63);
    closeButton.setRespectFileOpen(false);
    closeButton.draw();
  }

}

function drawFakeNews() {
  if (fakeNewsOpen) {
    let newsPicture = chats[currentChat]["fakeNews"];
    image(newsPicture, width/2, height/2);
    let closeButton = new InteractionButton("", function() {
      fakeNewsOpen = !fakeNewsOpen;
    });
    closeButton.setImage(cargoWindowCloseHover, cargoWindowClose);
    closeButton.setPosition(1373, 63);
    closeButton.setRespectFileOpen(false);
    closeButton.draw();
  }
}

function helpButton() {
  nukeWindowOpen = !nukeWindowOpen;
  if (!canNuke) {
    nukeWindowOpen = false;
  }
  if (nukeWindowOpen) {
    nuclearTriadWindow.setVisible(true);
    nuclearTriadWindow.tweenTo(width / 2, height / 2);
    //
    
    //
    fileOpen = true;
    fileSelected = "";
  } else {
    nuclearTriadWindow.tweenTo(width + 500,height / 2);
    fileOpen = false;
    fileSelected = "";
    //nuclearTriadWindow.setVisible(false)
  }
  console.log("help pressed!")
  //nukeSequence();
}

function triadPressed(cnt) {
  triadButtons[cnt] = !triadButtons[cnt];
  console.log("pressed");
  console.log(cnt);
}

function drawHelpTab() {
  let nukeMainButton = new InteractionButton("", nukeSequence);
  if (triadButtons[0] && triadButtons[1] && triadButtons[2]) {
    nukeMainButton.setImage(redButton, redButtonHover);
    nukeMainButton.setRespectFileOpen(false)
  } else {
    nukeMainButton.setImage(redButtonGray, redButtonGray);
    nukeMainButton.setRespectFileOpen(true)
  }
  
  let windowPos = nuclearTriadWindow.getPosition();
  windowPos[1] += 40;
  nukeMainButton.setPosition(windowPos[0], windowPos[1])
  nukeMainButton.draw();

  let cnt = 0;
  let triadButton = new InteractionButton("", function() {
    triadPressed(cnt);
  })

  triadButton.setRespectFileOpen(false);

  triadButton.setPosition(windowPos[0],windowPos[1]+250);
  let triadSprite = triadButtons[cnt] ? triadKeyButtonOn : triadKeyButtonOff;
  triadButton.setImage(triadSprite, triadSprite);
  triadButton.draw();

  triadButton.setPosition(windowPos[0] + 216, windowPos[1] - 125);
  cnt++;
  triadSprite = triadButtons[cnt] ? triadKeyButtonOn : triadKeyButtonOff;
  triadButton.setImage(triadSprite, triadSprite);
  triadButton.draw();

  triadButton.setPosition(windowPos[0] - 216, windowPos[1] - 125);
  cnt++;
  triadSprite = triadButtons[cnt] ? triadKeyButtonOn : triadKeyButtonOff;
  triadButton.setImage(triadSprite, triadSprite);
  triadButton.draw();

  let closeButton = new InteractionButton("", function() {
    helpButton();
  });
  closeButton.setImage(cargoWindowClose, cargoWindowCloseHover);
  closeButton.setPosition(windowPos[0]+415, windowPos[1]-517);
  closeButton.setRespectFileOpen(false);
  closeButton.draw();
}

function libraryButton() {
  if (newsOpen || cameraOpen || !hasFerocianNews) {
    return;
  }
  fakeNewsOpen = !fakeNewsOpen;
  console.log("library pressed!");
}

function draw() {
  mouseClick = mouseIsPressed && !mouseWasPressed;
  
  intervalTimer += deltaTime * 0.001;
  noStroke();
  background(11);
  rectMode(CENTER);
  //console.log(titleScreenPictures)
  
  // Written by Marcus
  // titleScreen
  if (stage == 0) {
    titleScreenButtons();
    drawImageArray(titleScreenPictures);
  } else if (stage == 1) {
    // main interaction demo
    goThroughQueue();
    drawChats();
    topGradient.draw();
    drawTrust();
    //chatBox.setVisible(chats[currentChat]["interactions"].length != 0)
    drawImageArray(mainInteractionPictures);
    drawHelpTab();

    let interactions = chats[currentChat]["interactions"];
    for (let i = 0; i < interactions.length; i++) {
      let offset = i - (interactions.length-1)/2
      let x = width/2 + (offset * 400);
      let y = height - 180;

      interactions[i].setPosition(x,y)

      interactions[i].draw(i, interactions.length)
    }
    // side bar
    let in_progress = [];
    let completed = [];
    for (let dictkey in chats) {
      if (chats[dictkey]["completed"]) {
        completed.push(dictkey);
      } else {
        in_progress.push(dictkey);
      }
    }
    // draw archive of in progress chats
    let yOffset = 225;
    let btn = new InteractionButton("", 0);
    btn.setImage(folderClosed, folderClosed);
    chats[currentChat]["checked"] = true;
    for (let i = 0; i < in_progress.length; i++) {
      yOffset += 40
      btn.setPosition(270,yOffset);
      btn.setText(in_progress[i]);
      btn.setOnClick(function() {swapChat(in_progress[i])})
      if (in_progress[i] == currentChat) {
        btn.setTextColor(color(0));
        btn.setImage(chatSelected);
      } else {
        btn.setTextColor(color(173), color(0));
        btn.setImage(folderClosed, chatHover);
      }
      btn.draw();
      if (chats[in_progress[i]]["checked"] == false) {
        image(notificationImg, 450, yOffset);
      }
      
      
    }

    yOffset += 70;
    completedSpacer.setPosition(225, yOffset);
    completedSpacer.draw();
    yOffset += 5;
    // draw archive of completed chats
    for (let i = 0; i < completed.length; i++) {
      yOffset += 40;
      btn.setPosition(270,yOffset);
      btn.setText(completed[i]);
      btn.setOnClick(function() {swapChat(completed[i])});
      if (completed[i] == currentChat) {
        btn.setTextColor(color(0));
        btn.setImage(chatSelected);
      } else {
        btn.setTextColor(color(173), color(0));
        btn.setImage(folderClosed, chatHover);
      }
      btn.draw();
    }
    

    drawFiles();
    if (trust <= 0 && !ending) {
      failStateSequence();
      intervalTimer = 0;
    }

    drawNews();
    drawFakeNews();
    drawCamera();
    toolbox.draw();
    buttons = [[cameraB, cameraHover, cameraButton], [news, newsHover, newsButton], [library, libraryHover, libraryButton], [help, helpHover, helpButton]];
    button_names = ["Camera", "News", "Fake News", "Help"];
    let toolButton = new InteractionButton("",console.log)
    toolButton.setRespectFileOpen(false);
    let toolX = 1515
    toolButton.setToolTip("button")
    for (let i = 0; i < 4; i++) {
      toolButton.setImage(buttons[i][0], buttons[i][1]);
      toolButton.setOnClick(buttons[i][2]);
      toolButton.setPosition(toolX, 840);
      toolButton.setToolTip(button_names[i])
      if (i == 2 && !hasFerocianNews) {
        toolButton.setImage(libraryBW);
      }

      if (i == 3 && !canNuke) {
        toolButton.setImage(helpBW)
      }
      if (i == 3 && !nukeWindowOpen) {
        toolButton.setRespectFileOpen(true)
      }
      toolButton.draw();

      toolX += 80;
    }
    drawToolTip();
  } else if (stage == -1) {
    let adjustedTime = intervalTimer / 2
    fill(255, 0, 0, (adjustedTime + 2)/nukeText.length * 255);
    textSize(50);
    textAlign(CENTER);
    
    let yOffset = 0;
    
    for (let i = 0; i < replacedText.length; i++) {
      textSize(35)
      text(replacedText[i], width/2, 800 + yOffset)
      yOffset+= 40;
      if (i +1> adjustedTime) {
        break;
      }
    }

    if (replacedText.length + 1 < adjustedTime) {
    image(recycledMural, width/2, 400)
    }
  } else if (stage == -2) {
    let adjustedTime = intervalTimer / 2
    fill(255, 0, 0, (adjustedTime + 2)/nukeText.length * 255)
    textSize(50);
    textAlign(CENTER);
    
    let yOffset = 0;
    
    for (let i = 0; i < nukeText.length; i++) {
      textSize(35)
      text(nukeText[i], width/2, 800 + yOffset)
      yOffset+= 40;
      if (i +1> adjustedTime) {
        break;
      }
    }

    if (nukeText.length < adjustedTime) {
    image(nukeMural, width/2, 400)
    }
  } else if (stage == -3) {
    let adjustedTime = intervalTimer / 2
    fill(255, 0, 0, (adjustedTime + 2)/cogText.length * 255)
    textSize(50);
    textAlign(CENTER);
    
    let yOffset = 0;
    
    for (let i = 0; i < cogText.length; i++) {
      textSize(35)
      text(cogText[i], width/2, 800 + yOffset)
      yOffset+= 40;
      if (i +1> adjustedTime) {
        break;
      }
    }

    if (cogText.length < adjustedTime) {
    image(cogMural, width/2, 400)
    }
  } else if (stage == -4) {
    let adjustedTime = intervalTimer / 2
    fill(255, 0, 0, (adjustedTime + 2)/aegisText.length * 255)
    textSize(50);
    textAlign(CENTER);
    
    let yOffset = 0;
    
    for (let i = 0; i < aegisText.length; i++) {
      textSize(35)
      text(aegisText[i], width/2, 800 + yOffset)
      yOffset+= 40;
      if (i +1> adjustedTime) {
        break;
      }
    }
    if (aegisText.length < adjustedTime) {
    image(aegisMural, width/2, 400)
    }
  } else if (stage == -5) {
    let adjustedTime = intervalTimer / 2
    fill(255, 0, 0, (adjustedTime + 2)/doubleAgentText.length * 255)
    textSize(50);
    textAlign(CENTER);
    
    let yOffset = 0;
    
    for (let i = 0; i < doubleAgentText.length; i++) {
      textSize(35)
      text(doubleAgentText[i], width/2, 800 + yOffset)
      yOffset+= 40;
      if (i +1> adjustedTime) {
        break;
      }
    }
    if (doubleAgentText.length < adjustedTime) {
    image(doubleAgentMural, width/2, 400)
    }
  } else if (stage == 2) { // settings
    // body
  } else if (stage == 3) { // credits
    //
    fill(255);
    textAlign(CENTER);
    textSize(40);
    textFont(font2);
    text("Created by Noah and Marcus", width / 2, 300);
    fill(255, 0, 0);
    text("Inspired By", width / 2, 370);
    fill(255);
    text("Papers, Please", width / 2, 440);
    text("GUIS of Numerous Large Language Models", width / 2, 510);
    textFont(font);
    creditsBackButton = new InteractionButton("", function() {
      stage = 0;
    });
    creditsBackButton.setImage(backButton, backButtonHover);
    creditsBackButton.setPosition(width / 2, 850);
    creditsBackButton.draw();
  }
  mouseWasPressed = mouseIsPressed;
}