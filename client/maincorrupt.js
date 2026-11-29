<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Would U Rather? A Discord Activity</title>

<style>
body {
    font-family: Arial, sans-serif;
    background-image: url("./background.png");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    color: white;
    text-align: center;
    padding-top: 50px;
    margin: 0;
}

.container {
    background: rgba(0, 0, 0, 0.55);
    width: 80%;
    max-width: 700px;
    margin: auto;
    padding: 30px;
    border-radius: 20px;
    backdrop-filter: blur(10px);
}

.logo {
    width: 250px;
    height: auto;
    display: block;
    margin: 0 auto 20px auto;
}

#question {
    font-size: 28px;
    margin-bottom: 30px;
}

button {
    padding: 15px 25px;
    font-size: 18px;
    margin: 10px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
}

.choice {
    background: white;
    color: black;
}

.choice:hover {
    background: #ddd;
}

#score {
    margin-top: 20px;
    font-size: 22px;
}
</style>
</head>

<body>

<div class="container">

<img src="logo.png" class="logo">

<div id="question"></div>

<button class="choice" id="option1"></button>
<button class="choice" id="option2"></button>

<br><br>

<div id="score">Questions Answered: 0</div>

<div id="answer"></div>

</div>

<script>
const questions = [
["Live in Hogwarts","Live in Star Wars"],
["Fly","Teleport"],
["Unlimited Pizza","Unlimited Tacos"],
["Dragon","Dinosaur"],
["Live in Space","Live Underwater"],
["Super Strength","Super Speed"],
["Read Minds","Be Invisible"],
["Never Sleep","Never Eat"],
["Million Dollars","Never Work Again"],
["Live in the Past","Live in the Future"],
["Own a Yacht","Own a Jet"],
["Fight 100 Duck-Sized Horses","Fight 1 Horse-Sized Duck"],
["Be Rich","Be Famous"],
["Control Fire","Control Water"],
["Cats","Dogs"],
["Summer Forever","Winter Forever"],
["Robot Assistant","Flying Car"],
["Pause Time","Rewind Time"],
["Batman","Spider-Man"],
["Mountain House","Beach House"],
["Own an Arcade","Own a Bowling Alley"],
["Be able to talk to animals","Be able to speak every language"],
["Always be 10 minutes late","Always be 20 minutes early"],
["Have a personal chef","Have a personal chauffeur"],
["Live without music","Live without movies"],
["Only eat sweet food","Only eat salty food"],
["Spend a year on a deserted island","Spend a year in Antarctica"],
["Have unlimited Wi-Fi","Have unlimited pizza"],
["Own a castle","Own a private island"],
["Never use social media again","Never watch TV again"],
["Have a photographic memory","Have a genius IQ"],
["Be able to breathe underwater","Be able to fly"],
["Win the lottery","Find true love"],
["Be a famous actor","Be a famous athlete"],
["Always tell the truth","Always lie"],
["Have a rewind button","Have a pause button"],
["Travel the world for free","Eat for free forever"],
["Be a wizard","Be a superhero"],
["Only listen to one song forever","Only watch one movie forever"],
["Have no internet","Have no phone"],
["Live in a video game","Live in a movie"],
["Eat only burgers","Eat only tacos"],
["Be able to teleport","Be able to time travel"],
["Fight a bear","Fight a shark"],
["Explore space","Explore the deep ocean"],
["Have a dragon","Have a phoenix"],
["Live in the mountains","Live near the ocean"],
["Get $1000 a day","Get $1 million today"],
["Have super hearing","Have super vision"],
["Be invisible","Read minds"],
["Never get sick","Never feel pain"],
["Live forever","Know when you'll die"],
["Own every game console","Own every game ever made"],
["Always be lucky","Always be smart"],
["Be able to shapeshift","Be able to clone yourself"],
["Have unlimited money","Have unlimited free time"],
["Only drink coffee","Only drink tea"],
["Be a pirate","Be a ninja"],
["Ride a unicorn","Ride a dragon"],
["Have a jetpack","Have a flying car"],
["Find buried treasure","Discover a new planet"],
["Play every instrument","Speak every language"],
["Never need sleep","Never need food"],
["Own a zoo","Own an amusement park"],
["Be famous online","Be famous in real life"],
["Live in medieval times","Live in the future"],
["Have laser eyes","Have ice powers"],
["Always win arguments","Always win games"],
["Be best friends with Batman","Be best friends with Spider-Man"],
["Only eat breakfast foods","Only eat desserts"],
["Live on Mars","Live on the Moon"],
["Never pay taxes","Never pay for food"],
["Have unlimited books","Have unlimited games"],
["Be incredibly funny","Be incredibly attractive"],
["Control weather","Control gravity"],
["Know every secret","Forget every bad memory"],
["Have a pet tiger","Have a pet wolf"],
["Be able to walk through walls","Be able to walk on water"],
["Play sports professionally","Play music professionally"],
["Own the fastest car","Own the largest yacht"],
["Be able to freeze time","Be able to fast-forward time"],
["Have super strength","Have super speed"],
["Always have great luck","Always have great timing"],
["Be the funniest person alive","Be the smartest person alive"],
["Never have homework","Never have chores"],
["Have unlimited batteries","Have unlimited fuel"],
["Always know the answer","Always know the question"],
["Explore the jungle","Explore the Arctic"],
["Have x-ray vision","Have night vision"],
["Own a sports team","Own a movie studio"],
["Be able to summon money","Be able to summon food"],
["Only travel by boat","Only travel by plane"],
["Have a robot butler","Have a robot bodyguard"],
["Always be warm","Always be cool"],
["Own every LEGO set","Own every video game"],
["Fight alongside Thor","Fight alongside Iron Man"],
["Live in Gotham","Live in Metropolis"],
["Have telekinesis","Have telepathy"],
["Never lose your phone","Never lose your keys"],
["Be stuck in Minecraft","Be stuck in Roblox"],
["Win every race","Win every competition"],
["Own a restaurant","Own a hotel"],
["Be able to see the future","Be able to change the past"],
["Have a golden voice","Have perfect dance skills"],
["Only wear pajamas","Only wear formal clothes"],
["Have unlimited candy","Have unlimited ice cream"],
["Live in a treehouse","Live in a lighthouse"],
["Be an astronaut","Be an explorer"],
["Own a giant aquarium","Own a giant greenhouse"],
["Always have perfect weather","Always have perfect health"],
["Be a detective","Be an inventor"],
["Have free gas forever","Have free groceries forever"],
["Only use Windows","Only use Mac"],
["Have every streaming service","Have every gaming subscription"],
["Be able to create fire","Be able to create ice"],
["Be loved by everyone","Be respected by everyone"],
["Own a theme park","Own a water park"],
["Get a new superpower every year","Keep one perfect superpower forever"]
];

let score = 0;
let currentQuestion;

function loadQuestion() {
    let newQuestion;

    do {
        newQuestion =
            questions[Math.floor(Math.random() * questions.length)];
    } while (newQuestion === currentQuestion);

    currentQuestion = newQuestion;

    document.getElementById("question").innerText =
        "Would you rather...";

    document.getElementById("option1").innerText =
        currentQuestion[0];

    document.getElementById("option2").innerText =
        currentQuestion[1];

    document.getElementById("answer").innerText = "";
}

function choose(option) {
    score++;

    document.getElementById("score").innerText =
        "Questions Answered: " + score;

    document.getElementById("answer").innerHTML =
        "<h2>You chose: " + option + "</h2>";

    setTimeout(() => {
        document.getElementById("answer").innerHTML = "";
        loadQuestion();
    }, 1000);
}

document.getElementById("option1").addEventListener(
    "click",
    () => choose(currentQuestion[0])
);

document.getElementById("option2").addEventListener(
    "click",
    () => choose(currentQuestion[1])
);

loadQuestion();

</script>

</body>
</html>