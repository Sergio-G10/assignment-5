let playerChoices = document.querySelectorAll('.player-choice');

// Add event listeners to choices
for (let i = 0; i < playerChoices.length; i++) {
  let playerChoice = playerChoices[i];
  playerChoices[i].addEventListener('click', () => {
    selectPlayerChoice(playerChoice);
  });
}

function selectPlayerChoice(playerChoice) {
  // highlight and add class
  playerChoice.classList.add('highlight');
  playerChoice.id = 'chosen';

  // disable other options
  for (let i = 0; i < playerChoices.length; i++) {
    playerChoices[i].style.pointerEvents = 'none';
  }

  // find the player's choice
  let playerTextChoice = playerChoice.querySelector('img').src;
  playerTextChoice = playerTextChoice.split('/').pop();

  // use callback to ensure that animation plays
  selectComputerChoice(function(result) {
    let computerChoice = result;
    console.log(computerChoice);

    // Logic to find winner and return result
    let gameResult = selectWinner(playerTextChoice, computerChoice);
    
    winScreen(gameResult);
  });
} 

function selectComputerChoice(callback) {
  // Random number 0-2 for three choices
  let randomChoice = Math.floor(Math.random() * 3);

  let imageChoices = ["./images/paper.PNG", "./images/rock.PNG", "./images/scissors.PNG", "./images/paper.PNG", "./images/rock.PNG", "./images/scissors.PNG"];

  let computerImage = document.querySelector('#computer-choice');

  // Setup a change in image every half-second
  var id = setInterval(changeImage, 500);
  var index = 0;

  function changeImage() {
    // Six iterations for 3 seconds of "thinking"
    if (index == 6) {
      document.getElementById('computer-choice-container').classList.add('computer-highlight');
      computerImage.src = imageChoices[randomChoice];
      clearInterval(id);

      // After cycling through, return computer choice
      callback(imageChoices[randomChoice].substring(9));
    } else {
      computerImage.src = imageChoices[index];
      index++;
    }
  }
}

// Logic for who won
function selectWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "Draw";
  } else if (playerChoice === "rock.PNG" && computerChoice === "scissors.PNG") {
    return "Player Wins!";
  } else if (playerChoice === "scissors.PNG" && computerChoice === "paper.PNG") {
    return "Player Wins!";
  } else if (playerChoice === "paper.PNG" && computerChoice === "rock.PNG") {
    return "Player Wins!";
  }else if (computerChoice === "rock.PNG" && playerChoice === "scissors.PNG") {
    return "Computer Wins!";
  } else if (computerChoice === "scissors.PNG" && playerChoice === "paper.PNG") {
    return "Computer Wins!";
  } else if (computerChoice === "paper.PNG" && playerChoice === "rock.PNG") {
    return "Computer Wins!";
  }
}

// Creates win screen and playAgain which resets game
function winScreen(gameResult) {
  let playAgain = document.createElement('button');
  let playAgainText = document.createTextNode("Play Again!");
  playAgain.appendChild(playAgainText);

  let winText = document.createTextNode(gameResult);
  let header = document.createElement('h3');
  header.appendChild(winText);

  let resultDiv = document.getElementById('result');
  resultDiv.appendChild(header);
  resultDiv.appendChild(playAgain);

  playAgain.addEventListener('click', () => {
    header.remove();
    let playerChoice = document.getElementById('chosen');
    playerChoice.classList.remove('highlight');
    playerChoice.id = "";
    for (let i = 0; i < playerChoices.length; i++) {
      playerChoices[i].style.pointerEvents = 'auto';
    }
    document.getElementById('computer-choice-container').classList.remove('computer-highlight');
    document.getElementById('computer-choice').src = './images/question-mark.PNG';
    playAgain.remove();
  });
}