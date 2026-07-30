const express = require('express');
const router = express.Router();

const fs = require('fs');
const path = require('path');

/* FILE PATH */

const filePath = path.join(
    __dirname,
    '../data/questions.json'
);

/* CREATE FILE IF NOT EXISTS */

if(!fs.existsSync(filePath)){

    fs.writeFileSync(
        filePath,
        JSON.stringify([])
    );
}

/* GET ALL QUESTIONS */

router.get('/questions', (req,res)=>{

    const questions =
    JSON.parse(
        fs.readFileSync(filePath)
    );

    res.json(questions);
});

/* ADD QUESTION */

router.post('/add-question', (req,res)=>{

    const {
        question,
        answer,
        type,
        category,
        difficulty,
        description,
        options
    } = req.body;

    /* VALIDATION */

    if(!question || !answer){

        return res.json({

            success:false,
            message:'Question and answer required'

        });
    }

    /* READ OLD QUESTIONS */

    const questions =
    JSON.parse(
        fs.readFileSync(filePath)
    );

    /* NEW QUESTION */

    const newQuestion = {

        id: Date.now(),

        question,
        answer,
        type,
        category,
        difficulty,
        description,
        options
    };

    questions.push(newQuestion);

    /* SAVE */

    fs.writeFileSync(
        filePath,
        JSON.stringify(
            questions,
            null,
            2
        )
    );

    res.json({

        success:true,

        message:'Question Added Successfully',

        questions
    });
});

/* DELETE QUESTION */

router.delete('/delete/:id', (req,res)=>{

    const id =
    parseInt(req.params.id);

    let questions =
    JSON.parse(
        fs.readFileSync(filePath)
    );

    questions =
    questions.filter(
        q => q.id !== id
    );

    fs.writeFileSync(
        filePath,
        JSON.stringify(
            questions,
            null,
            2
        )
    );

    res.json({

        success:true,

        message:'Question Deleted'
    });
});

module.exports = router;