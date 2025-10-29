const express = require("express");

const axios = require("axios");

const app = express();

app.get("/combine", async (req, res) => {

  try {

    const urls = [

      "https://www.google.com",

      "https://www.facebook.com",

      "https://en.wikipedia.org/wiki/Main_Page",

      "https://www.nytimes.com"

    ];

    const responses = await Promise.allSettled(

      urls.map(url => axios.get(url))

    );


    const combined = responses.map((resp, index) => {

      if (resp.status === "fulfilled") {

        return {

          url: urls[index],

          data: resp.value.data   

        };

      } else {

        return {

          url: urls[index],

          error: resp.reason.message

        };

      }

    });

    res.json({

      message: "Combined API result",

      results: combined

    });

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

app.listen(3000, () => {

  console.log("Server running on port 3000");

});

 