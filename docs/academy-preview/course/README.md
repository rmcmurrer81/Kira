# Your first model — Kira Labs Coding Academy
This free starter course builds a real, tiny logistic classifier. It has three numeric weights and learns a fictional game-light rule from invented labeled rows. It is not a general chatbot, biological mind, physical hardware controller, or native NewBrain.

## Start from nothing
Open the three files in a text editor: `model.js`, `verify.js` and `continue.js`. Both are complete original educational programs. The model starts with [0, 0, 0]. A fresh prediction is 0.5; one supervised update at rate 0.2 for x=2, room 0, label 1 produces [0.1, 0.2, 0] and a prediction about 0.622459. Find and read `predict`, `learn`, `train`, `evaluate`, `schedule`, and `checkpoint`. Each function is used by the browser course and by the local program.

## Run a first experiment
With Node.js installed, place the three files in a new folder. In a terminal opened in that folder:
```
node model.js mixed 0.12 8 first-model.json
node verify.js first-model.json
```
The arguments select the schedule, learning rate, review rounds and output file. The program writes a new file only; it refuses to overwrite an existing one. The verifier reconstructs the exact expected updates and evaluates reserved input values independently. A valid result only means this particular fixture and checkpoint agree.

## Explore carefully
To continue the actual earlier weights, run `node continue.js first-model.json second-model.json mixed 0.06 4`, then `node verify.js second-model.json`. The continuation verifier reconstructs the entire training history. Alternatively, compare a fresh run with a different schedule, e.g. `node model.js blocked 0.12 8 comparison-model.json`. Keep the earlier file. Compare old accuracy, new accuracy and earlier loss rather than choosing the highest practice score. Edit one setting at a time. Practice rows use x = ±1, ±3; reserved rows use x = ±2, ±4. Test values are never passed to the optimizer. A model with a perfect score on this tiny split may still fail on other inputs.

The browser shows actual model functions and runnable sample programs. Its bounded edit field accepts a numeric `const` declaration and invokes the real model, not arbitrary code. To implement your own formulas or change the feature definitions, edit the source locally and update the independent verifier to match your new architecture. Write your own test rows before training. Do not put personal records or sensitive data in exercises.

## Preserve a version
Save a new checkpoint file for each experiment. Restore the earlier verified model if later training weakens what it knew. The full Academy is planned to offer additional guided programming, adaptive teaching, projects, and ways to continue training and testing larger models. There is no public course grade or certification here.
