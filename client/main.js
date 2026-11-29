import { DiscordSDK } from "@discord/embedded-app-sdk";
import './style.css';
import logo from './logo.png';

let discordSdk = null;

if (window.location.search.includes("frame_id")) {
  discordSdk = new DiscordSDK("1576455095065907260");

  (async () => {
    try {
      await discordSdk.ready();
      console.log("Discord SDK connected");
    } catch (err) {
      console.error(err);
    }
  })();
}

const questions = [
  ["Live in Hogwarts", "Live in Star Wars"],
  ["Fly", "Teleport"],
  ["Unlimited Pizza", "Unlimited Tacos"],
  ["Dragon", "Dinosaur"],
  ["Live in Space", "Live Underwater"],
  ["Super Strength", "Super Speed"],
  ["Read Minds", "Be Invisible"],
  ["Never Sleep", "Never Eat"],
  ["Million Dollars", "Never Work Again"],
  ["Live in the Past", "Live in the Future"],
  ["Own a Yacht", "Own a Jet"],
  ["Fight 100 Duck-Sized Horses", "Fight 1 Horse-Sized Duck"],
  ["Be Rich", "Be Famous"],
  ["Control Fire", "Control Water"],
  ["Cats", "Dogs"],
  ["Summer Forever", "Winter Forever"],
  ["Robot Assistant", "Flying Car"],
  ["Pause Time", "Rewind Time"],
  ["Batman", "Spider-Man"],
  ["Mountain House", "Beach House"],
  ["Own an Arcade", "Own a Bowling Alley"],
  ["Be able to talk to animals", "Be able to speak every language"],
  ["Always be 10 minutes late", "Always be 20 minutes early"],
  ["Have a personal chef", "Have a personal chauffeur"],
  ["Live without music", "Live without movies"],
  ["Only eat sweet food", "Only eat salty food"],
  ["Spend a year on a deserted island", "Spend a year in Antarctica"],
  ["Have unlimited Wi-Fi", "Have unlimited pizza"],
  ["Own a castle", "Own a private island"],
  ["Never use social media again", "Never watch TV again"],
  ["Have a photographic memory", "Have a genius IQ"],
  ["Be able to breathe underwater", "Be able to fly"],
  ["Win the lottery", "Find true love"],
  ["Be a famous actor", "Be a famous athlete"],
  ["Always tell the truth", "Always lie"],
  ["Have a rewind button", "Have a pause button"],
  ["Travel the world for free", "Eat for free forever"],
  ["Be a wizard", "Be a superhero"],
  ["Only listen to one song forever", "Only watch one movie forever"],
  ["Have no internet", "Have no phone"],
  ["Live in a video game", "Live in a movie"],
  ["Eat only burgers", "Eat only tacos"],
  ["Be able to teleport", "Be able to time travel"],
  ["Fight a bear", "Fight a shark"],
  ["Explore space", "Explore the deep ocean"],
  ["Have a dragon", "Have a phoenix"],
  ["Live in the mountains", "Live near the ocean"],
  ["Get $1000 a day", "Get $1 million today"],
  ["Have super hearing", "Have super vision"]
]

let score = 0
let currentQuestion

document.querySelector('#app').innerHTML = `
  <div class="container">

    <img src="${logo}" class="logo">

    <div id="question"></div>

    <button class="choice" id="option1"></button>
    <button class="choice" id="option2"></button>

    <br><br>

        <div id="score">Questions Answered: 0</div>

    <div id="answer"></div>

  </div>
`

function loadQuestion() {
  currentQuestion =
    questions[Math.floor(Math.random() * questions.length)]

  document.getElementById('question').innerText =
    'Would you rather...'

  document.getElementById('option1').innerText =
    currentQuestion[0]

  document.getElementById('option2').innerText =
    currentQuestion[1]

  document.getElementById('answer').innerText = ''
}

function choose(option) {
  score++

  document.getElementById('score').innerText =
    `Questions Answered: ${score}`

  document.getElementById('answer').innerHTML =
    `<h2>You chose: ${option}</h2>`

  setTimeout(() => {
    document.getElementById('answer').innerHTML = ''
    loadQuestion()
  }, 1000)
}

document
  .getElementById('option1')
  .addEventListener('click', () =>
    choose(currentQuestion[0]))

document
  .getElementById('option2')
  .addEventListener('click', () => choose(currentQuestion[1]))


loadQuestion()