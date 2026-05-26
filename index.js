const express = require("express");

const app = express();

app.use(express.json());

app.post("/bfhl", (req, res) => {

    try {

        const data = req.body.data;

        let odd_numbers = [];
        let even_numbers = [];
        let alphabets = [];
        let special_characters = [];

        let sum = 0;
        let allAlphabets = [];

        data.forEach((item) => {

            if (!isNaN(item)) {

                let num = Number(item);

                sum += num;

                if (num % 2 === 0) {
                    even_numbers.push(item);
                } else {
                    odd_numbers.push(item);
                }

            }

            else if (/^[a-zA-Z]+$/.test(item)) {

                alphabets.push(item.toUpperCase());

                allAlphabets.push(...item.split(""));
            }

            else {

                special_characters.push(item);
            }

        });

        let reversed = allAlphabets.reverse();

        let concat_string = "";

        reversed.forEach((ch, index) => {

            if (index % 2 === 0) {
                concat_string += ch.toUpperCase();
            } else {
                concat_string += ch.toLowerCase();
            }

        });

        res.status(200).json({

            is_success: true,

            user_id: "nitesh_jatav_26052026",

            email: "niteshjatav241274@gmail.com",

            roll_number: "0827CS243D14",

            odd_numbers,

            even_numbers,

            alphabets,

            special_characters,

            sum: sum.toString(),

            concat_string

        });

    } catch (error) {

        res.status(500).json({

            is_success: false,
            message: error.message

        });

    }

});

app.listen(3000, () => {

    console.log("Server Started");

});