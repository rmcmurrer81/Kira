(function(){'use strict';const scripts=[
'Welcome to the Learning Studio. Every model begins with numbers called weights. These three weights are freshly initialized, not pretrained. Predict twice and notice that reading a weight does not change it. You are making an inference, not learning yet.',
'Now teach one example. The model predicts a probability, compares it with the target, and calculates a loss. A gradient tells us which direction to move the weights. The learning rate controls the size of that movement. Freeze the shared weight to see how training can change some numbers while preserving others.',
'Practice and testing must be separate. The training examples use one set of numbers; the held-out test uses unfamiliar numbers. Inspect each prediction and compare its target. A good practice score alone cannot tell us whether the model learned a general pattern. Our test measures this small numeric task, not language.',
'New learning can damage older learning. Compare the same starting model and equal update opportunities. Blocked and mixed schedules receive the same lessons in different orders. Compare old and new accuracy and loss, and notice why unchanged accuracy can hide weakening confidence. The no-update and new-only controls answer different questions.',
'Now build your own tiny model from fresh weights. Choose a schedule, inspect how weights change, and save a checkpoint. Download the starter project and complete the two coding tasks yourself. Run the independent verifier before you keep a new version, and preserve the earlier file so you can roll back. This is the foundation of careful model development.'
];
const intro='Welcome to the Kira Labs Coding Academy preview. The full Academy is coming soon, with a planned adaptive teacher named Ada, more courses, and guided projects. For now, these self-guided lessons let you build, train, and test a tiny model from fresh weights. Let’s get started.';
const outro='You have explored how a small model learns, tests unfamiliar examples, and saves its progress. The full Kira Labs Coding Academy is coming soon, with Ada, more guided projects, and lessons that go far beyond this preview. Keep your code and your checkpoint, experiment with what you learned, and come back to Kira Labs for updates.';
const guide=window.AcademyNarration.create(['intro','lesson','outro']);
guide.set('intro',intro);guide.set('outro',outro);
let current=-1;window.PublicNarration={show(i){if(current===i)return;guide.stopActive();current=i;guide.set('lesson',scripts[i])},stop(){guide.stopActive()},scripts,intro,outro};
})();
