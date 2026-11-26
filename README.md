# game-rock-papers-scissors
This game will be played against the computer. You will write a function that randomly returns "rock", "paper" or "scissors".

You do not need to worry about the front-end part of the game. You will only write the logic for the game.

Requirements
You should have a function named getComputerChoice.
Your getComputerChoice function should return "rock", "paper", or "scissors" at random.
Hint: The Math.random method returns a random number that is greater than or equal to 0 and less than 1. Think about how you can use this to conditionally return one of the multiple choices. Use console.log() to print the result of the Math.random method to the console and see what you get.

Your game will be played by a human player. You will write a function that takes the user’s choice and returns it.

Create a function named getHumanChoice.
Write the code so that getHumanChoice will return one of the valid choices depending on what the user inputs.
Hint: Use the prompt() method to get the user’s input. Take a look at the MDN documentation  for more information.

Your game will keep track of the player’s score. You will write variables to keep track of the player’s score.

Create two new variables named humanScore and computerScore in the global scope.
Initialize those variables with the value of 0.
Your game will be played round by round. You will write a function that takes the human and computer player choices as arguments, plays a single round, increments the round winner’s score, and logs a winner announcement.

Create a new function named playRound.
Define two parameters for playRound. Parameter one is humanChoice and parameter two is computerChoice. Use these two parameters to take the human and computer choices as arguments.
Make your function’s humanChoice parameter case-insensitive so that players can input “rock”, “ROCK”, “RocK”, or other variations. Use the toLowerCase() method to make the string lowercase before comparing it.
Write the code for your playRound function that returns a string value representing the round winner.
If it is a tie, it should return "It's a tie!".
If the player wins, it should return "You win! [player choice] beats [computer choice]".
If the computer wins, it should return "You lose! [computer choice] beats [player choice]".
Increment the humanScore or computerScore variable based on the round winner.
Your game will play 3 rounds. You will write a function named playGame that calls playRound to play 3 rounds, keeps track of the scores, and declares a winner at the end.

Create a new function named playGame.
Create a loop that plays 3 rounds and calls the playRound function each time with the human’s choice and the computer’s choice functions as arguments.
At the end of the game, return the winner of the game based on who won the most rounds.
If the human player wins more rounds than the computer player, return a message that says "You win the game!".
If the computer player wins more rounds than the human player, return a message that says "You lose the game!".
Example Solution
Here is how the game should work, though yours can be more detailed in its implementation (your game may also begin immediately upon page load, without a button click):



# Created POST Endpoint 

- you can play:

curl -X POST http://localhost:3000/play \
  -H 'Content-Type: application/json' \
  -d '{"choice":"rock"}'

curl -X POST http://localhost:3000/play \
  -H 'Content-Type: application/json' \
  -d '{"choice":"paper"}'

curl -X POST http://localhost:3000/play \
  -H 'Content-Type: application/json' \
  -d '{"choice":"scissor"}'