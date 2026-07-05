const quotes = [
  '"You do not need to be sporty to start. You just need one move."',
  '"The first minute is the hardest. After that, your body starts voting yes."',
  '"A game outside can feel better than another hour of scrolling."',
  '"You can be a beginner and still belong in the game."',
  '"Touch grass, take a shot, miss it, laugh, try again."',
  '"Movement is not punishment. It is proof that your body can do cool stuff."',
  '"Get up like the main character. One move can flip the whole day."'
];

const challenges = [
  "Do one move for 10 minutes, then drink water.",
  "Try three layups, three passes, or three kicks. Misses still count.",
  "Invite one friend to do something outside after school.",
  "Take a screen break and stretch during two songs.",
  "Practice one skill until it feels slightly easier than when you started.",
  "Make a tiny obstacle course and beat your own time once."
];

const categoryLabels = {
  team: "Team Sport",
  easy: "Easy Anywhere",
  practice: "Practice Skill",
  inside: "Inside Move"
};

const categoryStyles = {
  team: ["#e3efff", "#123b9f"],
  easy: ["#dbf7e9", "#10623d"],
  practice: ["#ffe5d4", "#9a3c12"],
  inside: ["#f5e7ff", "#60328f"]
};

const moves = [
  { name: "Basketball Shootaround", category: "team", icon: "BB", description: "Find a hoop and take easy shots close to the basket. Back up only when you feel ready.", how: "Start two big steps from the hoop. Bend your knees, aim at the square on the backboard, and follow through with your shooting hand like you are reaching into a cookie jar.", tips: ["Keep your feet pointed at the hoop.", "Shoot from close range before trying far shots.", "Do not throw with two stiff arms. Use your legs and wrist."] },
  { name: "Soccer Passing", category: "team", icon: "SO", description: "Pass with a friend, a wall, or a fence. Try soft passes first and aim for control.", how: "Put your plant foot next to the ball, swing your kicking foot with the inside of your foot, and aim for a spot on the wall or your friend's feet.", tips: ["Look up before you pass.", "Use the inside of your foot for accuracy.", "Do not kick with your toe unless you are just messing around."] },
  { name: "Flag Football Routes", category: "team", icon: "FF", description: "Run short routes, catch easy throws, and make it about movement instead of big hits.", how: "Pick a simple route like straight, slant, or comeback. Run at half speed first, turn your head early, and catch with soft hands.", tips: ["Keep space from roads and hard obstacles.", "Start with short throws.", "Do not stare at the ball the whole route or you will slow down."] },
  { name: "Volleyball Bumps", category: "team", icon: "VB", description: "Bump a soft ball back and forth. Count how many times you can keep it up.", how: "Hold your arms straight together, bend your knees, and let the ball bounce off your forearms. Push up with your legs instead of swinging wildly.", tips: ["Use a soft ball if you are new.", "Keep your thumbs side by side.", "Do not hit the ball with your wrists or fists."] },
  { name: "Kickball", category: "team", icon: "KB", description: "Use a playground ball and make simple bases. It feels like baseball without the hard parts.", how: "Roll the ball smoothly, kick with the top or inside of your foot, then run to the next base. Keep the bases far enough apart to move but not so far it feels impossible.", tips: ["Use a soft playground ball.", "Watch where you are running.", "Do not kick when someone is standing too close."] },
  { name: "Dodgeball Accuracy", category: "team", icon: "DA", description: "Aim at cones, pillows, or chalk circles before playing a full game.", how: "Set up safe targets and throw below shoulder height. Step with the opposite foot, point at the target, and release smoothly.", tips: ["Aim at objects, not faces.", "Use soft balls only.", "Do not throw as hard as possible. Accuracy comes first."] },
  { name: "Relay Race", category: "team", icon: "RR", description: "Run, skip, or speed-walk to a marker and back. Teams make it loud and funny.", how: "Pick a marker, decide how each person moves, and tag the next person with a hand tap. Try one easy round before racing.", tips: ["Clear the running lane.", "Slow down before turning around.", "Do not shove the next runner when tagging."] },
  { name: "Ultimate Disc", category: "team", icon: "UD", description: "Toss a disc to a friend and jog into open space. Short throws are the secret.", how: "Hold the disc flat, point your shoulder at your target, and snap your wrist. Run to open space after you throw.", tips: ["Throw short until the disc flies flat.", "Keep your eyes on open space.", "Do not throw into a crowded area."] },
  { name: "Walk and Talk", category: "easy", icon: "WT", description: "Take a 10-minute walk with music, a friend, or just your own thoughts.", how: "Pick a safe route and walk at a pace where you can still talk. Notice three things outside before turning back.", tips: ["Stay on sidewalks or safe paths.", "Bring water if it is hot.", "Do not stare at your screen while walking."] },
  { name: "Bike Around the Block", category: "easy", icon: "BI", description: "Ride one safe loop. Add another only if your legs still feel good.", how: "Check your brakes, put on a helmet, and ride one familiar loop. Keep your eyes ahead and use easy speed.", tips: ["Wear a helmet.", "Watch driveways and corners.", "Do not race in traffic or crowded places."] },
  { name: "Jump Rope", category: "easy", icon: "JR", description: "Start with ten jumps. Rest. Try ten more. Tiny sets build quickly.", how: "Hold the handles near your hips, turn with your wrists, and jump low. Try sets of 10 instead of going until you are exhausted.", tips: ["Use a clear flat space.", "Jump on the balls of your feet.", "Do not jump super high. Small jumps work better."] },
  { name: "Scooter Cruise", category: "easy", icon: "SC", description: "Push, glide, and turn around cones or driveway cracks.", how: "Push with one foot and keep the other foot steady on the scooter. Practice smooth stops and wide turns before going faster.", tips: ["Wear a helmet.", "Keep both hands on the bars.", "Do not ride down steep hills until you can stop easily."] },
  { name: "Playground Circuit", category: "easy", icon: "PC", description: "Climb, swing, balance, and jog between spots. The playground can be your gym.", how: "Choose four stations, like slide stairs, balance line, swings, and a short jog. Do each one once, rest, then repeat.", tips: ["Wait your turn.", "Use equipment the normal way.", "Do not jump from high spots just to look cool."] },
  { name: "Chalk Sprint Lines", category: "easy", icon: "CS", description: "Draw start and finish lines on the sidewalk, then race yourself.", how: "Draw two lines 10 to 20 steps apart. Start slow, sprint to the finish, walk back, and try again after you catch your breath.", tips: ["Pick a dry, clear sidewalk.", "Warm up with walking first.", "Do not sprint into streets or blind corners."] },
  { name: "Backyard Catch", category: "easy", icon: "BC", description: "Throw a soft ball back and forth. Make the distance bigger after five catches.", how: "Stand close, point your shoulder at your partner, and step as you throw. Catch with two hands until you feel confident.", tips: ["Use a soft ball to start.", "Call out before throwing.", "Do not throw when your partner is not looking."] },
  { name: "Dance Break", category: "easy", icon: "DB", description: "Play one song and move however you want. No choreography required.", how: "Pick a hype song and move for the whole track. Try big arms, quick feet, spins, or copying one move from a video.", tips: ["Clear the floor first.", "Move in a way that feels good.", "Do not worry about looking perfect. The win is moving."] },
  { name: "Dribble Control", category: "practice", icon: "DC", description: "Bounce a basketball low, high, right hand, left hand, and around your feet.", how: "Stand with knees bent and eyes forward. Dribble low with your fingertips, then switch hands after 20 bounces.", tips: ["Use fingertips, not your palm.", "Keep the ball near your body.", "Do not slap the ball hard; control beats noise."] },
  { name: "Wall Ball", category: "practice", icon: "WB", description: "Throw a tennis ball at a wall and catch it. Switch hands when it gets easy.", how: "Stand a few steps from a wall, throw underhand or overhand, and catch after one bounce or no bounce. Make the target smaller as you improve.", tips: ["Use a wall that is safe to hit.", "Start close enough to control the catch.", "Do not throw near windows or cars."] },
  { name: "Soccer Toe Taps", category: "practice", icon: "TT", description: "Tap the top of a ball with one foot, then the other. Go slow first.", how: "Place the ball in front of you. Tap the top with one foot, switch feet, and keep your weight centered.", tips: ["Start slow and steady.", "Keep the ball still before speeding up.", "Do not stomp on the ball. Light taps work."] },
  { name: "Free Throw Form", category: "practice", icon: "FT", description: "Stand close to the hoop and focus on the same motion every time.", how: "Line up your feet, bend your knees, lift the ball smoothly, and hold your follow-through. Repeat the same routine before every shot.", tips: ["Use the same stance each time.", "Aim softly, not angrily.", "Do not rush the shot just because someone is watching."] },
  { name: "Balance Beam Line", category: "practice", icon: "BL", description: "Walk along a curb, tape line, or sidewalk crack without stepping off.", how: "Put one foot in front of the other and look a few steps ahead. Hold your arms out if it helps.", tips: ["Use a low line, not a high ledge.", "Step off safely if you wobble.", "Do not practice near traffic."] },
  { name: "Tennis Bounce Ups", category: "practice", icon: "TB", description: "Bounce a ball on a racket or your palm. Try to beat your own record.", how: "Hold the racket flat and tap the ball up softly. Count each bounce and restart when it drops.", tips: ["Keep the taps small.", "Watch the ball all the way down.", "Do not swing big or the ball will fly away."] },
  { name: "Sprint Starts", category: "practice", icon: "SS", description: "Practice quick takeoffs for five seconds at a time. Rest between each one.", how: "Start in a ready stance, lean slightly forward, and drive your arms as you take your first three steps.", tips: ["Warm up before sprinting.", "Run only a short distance.", "Do not lock your knees at the start."] },
  { name: "Agility Ladder", category: "practice", icon: "AL", description: "Use chalk or tape squares and step through them in different patterns.", how: "Draw boxes on the ground. Step both feet into each box, then try in-in-out-out or sideways steps.", tips: ["Start slower than you think.", "Keep your feet light.", "Do not stare straight down the whole time."] },
  { name: "Pillow Balance", category: "inside", icon: "PB", description: "Stand on one foot near a wall. Switch feet when you wobble.", how: "Place one foot on a pillow and lift the other foot slightly. Hold the wall lightly if needed, then switch sides.", tips: ["Stay near a wall or chair.", "Use a soft low pillow.", "Do not do this on stairs or slippery floors."] },
  { name: "Hallway Bowling", category: "inside", icon: "HB", description: "Roll a soft ball at plastic bottles or cups. Reset and try a new angle.", how: "Set up bottles at the end of a hallway, step forward, and roll a soft ball along the floor.", tips: ["Use a soft ball.", "Clear breakable stuff first.", "Do not throw the ball through the air indoors."] },
  { name: "Sock Skating", category: "inside", icon: "SK", description: "On a safe smooth floor, slide slowly like you are skating. Keep space clear.", how: "Put on socks, clear the floor, and take slow sliding steps. Bend your knees and keep your arms ready for balance.", tips: ["Use only a safe smooth floor.", "Move slowly at first.", "Do not skate near furniture corners."] },
  { name: "Stair Steps", category: "inside", icon: "ST", description: "Step up and down one stair carefully for a short set. Hold the rail if needed.", how: "Step up with one foot, bring the other foot up, then step down with control. Do 10 slow reps and switch the starting foot.", tips: ["Use the bottom step.", "Hold the rail if you need it.", "Do not rush or skip steps."] },
  { name: "Laundry Basket Toss", category: "inside", icon: "LB", description: "Toss rolled socks into a basket. Move the basket farther when you are ready.", how: "Roll socks into soft balls, place a basket a few steps away, and toss with an easy arc.", tips: ["Use rolled socks only.", "Move breakables away.", "Do not throw hard. Aim smooth."] },
  { name: "Chair Squats", category: "inside", icon: "CQ", description: "Sit down and stand up with control. Do a few, rest, then do a few more.", how: "Stand in front of a sturdy chair, sit back until you touch it, then stand up tall. Keep your chest up.", tips: ["Use a stable chair.", "Keep knees pointing the same way as your toes.", "Do not flop down into the seat."] },
  { name: "Animal Walks", category: "inside", icon: "AW", description: "Bear crawl, crab walk, or frog hop across a room. Keep it silly and safe.", how: "Choose one movement and travel across a clear room. Try short distances, then rest before switching styles.", tips: ["Clear the floor first.", "Keep your hands under control.", "Do not crash into walls or furniture."] },
  { name: "Freeze Dance", category: "inside", icon: "FD", description: "Dance until the music pauses. Freeze, laugh, and start again.", how: "Play music and have someone pause it randomly. When it stops, freeze in place, then start again.", tips: ["Keep space around you.", "Land softly if you jump.", "Do not shove people while dancing."] },
  { name: "Mini Yoga Flow", category: "inside", icon: "YG", description: "Try three calm poses and breathe slowly. Movement can be quiet too.", how: "Try mountain pose, downward dog, and child's pose. Breathe slowly and move without forcing stretches.", tips: ["Use a soft mat or carpet.", "Stop if something hurts.", "Do not bounce in a stretch."] },
  { name: "Shadow Boxing", category: "inside", icon: "BX", description: "Punch the air lightly, move your feet, and keep plenty of room around you.", how: "Stand with knees bent, hands up, and throw light punches into open air. Add small steps forward, back, and side to side.", tips: ["Keep space clear.", "Punch the air, not people or walls.", "Do not lock your elbows at full speed."] },
  { name: "Balloon Volleyball", category: "inside", icon: "BV", description: "Use a balloon and tap it over a couch cushion or string.", how: "Set a soft divider, tap the balloon up, and try to send it over in three touches or fewer.", tips: ["Use a balloon or very soft ball.", "Keep away from lamps.", "Do not dive onto hard floors."] },
  { name: "Core Plank Timer", category: "inside", icon: "PL", description: "Hold a plank for as long as you can with good form. Ten seconds is a start.", how: "Put elbows under shoulders, step feet back, and make a straight line from head to heels. Stop before your back sags.", tips: ["Start with 10 seconds.", "Keep breathing.", "Do not let your hips drop toward the floor."] }
];

const quoteButton = document.querySelector("#quoteButton");
const quoteText = document.querySelector("#quoteText");
const moveGrid = document.querySelector("#moveGrid");
const moveCounter = document.querySelector("#moveCounter");
const filterButtons = document.querySelectorAll(".filter-button");
const randomMoveButton = document.querySelector("#randomMove");
const newChallengeButton = document.querySelector("#newChallenge");
const dailyChallenge = document.querySelector("#dailyChallenge");
const moveModal = document.querySelector("#moveModal");
const closeModalButton = document.querySelector("#closeModal");
const modalIcon = document.querySelector("#modalIcon");
const modalCategory = document.querySelector("#modalCategory");
const modalTitle = document.querySelector("#modalTitle");
const modalDescription = document.querySelector("#modalDescription");
const modalHow = document.querySelector("#modalHow");
const modalTips = document.querySelector("#modalTips");

let currentFilter = "all";
let lastFocusedCard = null;

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getMoveByName(name) {
  return moves.find((move) => move.name === name);
}

function setActiveFilter(filter) {
  currentFilter = filter;
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
}

function renderMoves(filter = "all") {
  if (!moveGrid) return;

  const visibleMoves = filter === "all" ? moves : moves.filter((move) => move.category === filter);
  moveGrid.innerHTML = visibleMoves.map((move) => {
    const [tagBg, tagInk] = categoryStyles[move.category];

    return `
      <button class="move-card" type="button" data-name="${move.name}" style="--icon-bg: ${tagBg}; --tag-bg: ${tagBg}; --tag-ink: ${tagInk};">
        <span class="move-icon" aria-hidden="true">${move.icon}</span>
        <span class="move-card-copy">
          <span class="move-title">${move.name}</span>
          <span class="move-description">${move.description}</span>
        </span>
        <span class="tag">${categoryLabels[move.category]}</span>
      </button>
    `;
  }).join("");

  moveCounter.textContent = `${visibleMoves.length} ${visibleMoves.length === 1 ? "move" : "moves"} loaded`;
}

function featureMove(move) {
  const card = document.querySelector(`[data-name="${CSS.escape(move.name)}"]`);
  if (!card) return;

  document.querySelectorAll(".move-card").forEach((item) => item.classList.remove("featured"));
  card.classList.add("featured");
  card.scrollIntoView({ behavior: "smooth", block: "center" });
}

function openMoveModal(move, trigger) {
  if (!moveModal || !move) return;

  const [tagBg, tagInk] = categoryStyles[move.category];
  lastFocusedCard = trigger || null;
  modalIcon.textContent = move.icon;
  modalIcon.style.setProperty("--icon-bg", tagBg);
  modalCategory.textContent = categoryLabels[move.category];
  modalCategory.style.color = tagInk;
  modalTitle.textContent = move.name;
  modalDescription.textContent = move.description;
  modalHow.textContent = move.how;
  modalTips.innerHTML = move.tips.map((tip) => `<li>${tip}</li>`).join("");
  moveModal.hidden = false;
  document.body.classList.add("modal-open");
  closeModalButton.focus();
}

function closeMoveModal() {
  if (!moveModal) return;

  moveModal.hidden = true;
  document.body.classList.remove("modal-open");
  if (lastFocusedCard) {
    lastFocusedCard.focus();
  }
}

if (quoteButton && quoteText) {
  quoteButton.addEventListener("click", () => {
    let nextQuote = randomFrom(quotes);
    while (nextQuote === quoteText.textContent && quotes.length > 1) {
      nextQuote = randomFrom(quotes);
    }
    quoteText.textContent = nextQuote;
  });
}

if (filterButtons.length) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setActiveFilter(button.dataset.filter);
      renderMoves(currentFilter);
    });
  });
}

if (moveGrid) {
  moveGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".move-card");
    if (!card) return;
    openMoveModal(getMoveByName(card.dataset.name), card);
  });
}

if (randomMoveButton) {
  randomMoveButton.addEventListener("click", () => {
    const pick = randomFrom(moves);
    setActiveFilter("all");
    renderMoves("all");
    featureMove(pick);
    openMoveModal(pick, document.querySelector(`[data-name="${CSS.escape(pick.name)}"]`));
  });
}

if (newChallengeButton && dailyChallenge) {
  newChallengeButton.addEventListener("click", () => {
    let nextChallenge = randomFrom(challenges);
    while (nextChallenge === dailyChallenge.textContent && challenges.length > 1) {
      nextChallenge = randomFrom(challenges);
    }
    dailyChallenge.textContent = nextChallenge;
  });
}

if (closeModalButton) {
  closeModalButton.addEventListener("click", closeMoveModal);
}

if (moveModal) {
  moveModal.addEventListener("click", (event) => {
    if (event.target === moveModal) {
      closeMoveModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !moveModal.hidden) {
      closeMoveModal();
    }
  });
}

renderMoves();
