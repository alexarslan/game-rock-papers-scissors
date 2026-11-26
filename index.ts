import express, { type Express, type Request, type Response } from 'express';

const app: Express = express();
const PORT: number = 3000;
app.use(express.json());

app.get('/', (req: Request, res: Response) => {
    res.send('Hello World!');
});

app.post('/play', (req: Request, res: Response) => {
    console.log("play started #########");
    const options = ['rock', 'paper', 'scissors'] as const;
    console.log("Your Options 'rock , paper, scissors' #########");
    const choice: String = req.body?.choice;
    console.log(`You choose: ${choice} #########`);

    // making sure we get valid string input from the user
    if (typeof choice !== 'string') {
        console.log("Missing choice #########");
        res.status(400).json({ error: 'Send a choice: rock, paper, or scissors.' });
        return;
    }

    // making sure user input is a valid option // rock, paper, or scissors
    const playerChoice = choice.trim().toLowerCase();
    if (!options.some((option) => option === playerChoice)) {
        console.log("'Choice must be rock, paper, or scissors.' #########");
        res.status(400).json({ error: 'Choice must be rock, paper, or scissors.' });
        return;
    }

    //computer selecting option at random
    const computerChoice = options[Math.floor(Math.random() * options.length)];
    
    console.log(`Computer chooses: ${computerChoice} #########`);
    
    // when does a player win ?
    const playerWins =
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper');
    
    console.log(`Player Wins: ${playerWins} #########`);
    
    // if computer and player choose same option its a tie other ways if player wins or computer wins
    const result =
        playerChoice === computerChoice
            ? "It's a tie!"
            : playerWins
                ? 'User wins !'
                : 'User loses !';

    console.log(`Player: ${playerChoice}, Computer: ${computerChoice}, Result: ${result}`);

    res.json({ playerChoice, computerChoice, result });
});

app.listen(PORT, () => {
    console.log(`####### We\'re online on port ${PORT} ######`);
});
