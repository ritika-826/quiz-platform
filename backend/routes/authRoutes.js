const express = require('express');

const router = express.Router();

/* TEMP USER STORAGE */

global.users = global.users || [];

/* REGISTER */

router.post('/register', async(req,res)=>{

    const {
        username,
        email,
        password
    } = req.body;

    const existingUser =
    global.users.find(
        user => user.username === username
    );

    if(existingUser){

        return res.json({

            success:false,

            message:'Username already exists'
        });
    }

    global.users.push({

        username,
        email,
        password
    });

    res.json({

        success:true,

        message:'Account Created Successfully'
    });
});

/* LOGIN */

router.post('/login', async(req,res)=>{

    const {
        username,
        password
    } = req.body;

    const user =
    global.users.find(
        user =>
        user.username === username &&
        user.password === password
    );

    if(!user){

        return res.json({

            success:false,

            message:'Invalid Credentials'
        });
    }

    res.json({

        success:true,

        message:'Login Successful'
    });
});

module.exports = router;