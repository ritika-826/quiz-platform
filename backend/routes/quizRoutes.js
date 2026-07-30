const express = require('express');
const router = express.Router();

const fs = require('fs');
const path = require('path');

const filePath = path.join(
    __dirname,
    '../data/questions.json'
);

/* GET QUESTIONS */

router.get('/', (req,res)=>{

    const questions =
    JSON.parse(
        fs.readFileSync(filePath)
    );

    res.json(questions);
});

/* SUBMIT QUIZ */

router.post('/submit', (req,res)=>{

    const { answers } = req.body;

    const questions =
    JSON.parse(
        fs.readFileSync(filePath)
    );

    let score = 0;

    questions.forEach((q,index)=>{

        if(
            answers[index] ===
            q.answer
        ){
            score++;
        }
    });

    res.json({

        score,
        total: questions.length
    });
});

module.exports = router;