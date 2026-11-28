const jwt = require('jsonwebtoken')
const express = require('express');
const router = express.Router();
const PORT = process.env.PORT;
const bcrypt = require('bcryptjs');
const { generatefile } = require('./generatePy')
const { executepy } = require("./executepy")
const { executeDart } = require('./executeDart')
const { generateDartfile } = require('./generateDart')
const { executeJava } = require("./executeJava")
const { generateJava } = require("./generateJava");
const { generateCFile } = require("./generateC");
const { executeC } = require("./executeC")
const { generateR } = require("./generateR");
const { executeR } = require("./executeR");
const { executejs } = require("./executejs");
const { generateJsFile } = require("./generatejs")
const { upload } = require("./multer")
const sendMail = require('./sendMail');

// const userfeedBack = require("../model/feedBackSchema") 
const userLearnProgressModel = require("../model/userLearningSchema");
const OpenAI = require("openai");
const ChatSession = require("../model/chatSchema")

require('../db/conn');
const User = require('../model/userSchema');
const feedBackSchema = require('../model/feedBackSchema');
const securityKey = process.env.SECRET_KEY

router.get('/', (req, res) => {
  res.send("Welcome to the Home page from auth.js");
  console.log(`User at URL : localhost:${PORT}${req.url}`)
})

router.use(express.urlencoded({ extended: true }))


router.post('/runpy', async (req, res) => {

  const { language = "py", code = "print('hello python')", input } = req.body;

  if (code === "") {
    return res.status(400).json({ success: false, error: "Please Enter Code" });
  }
  try {
    // need to generate a py file from the request 
    const filepath = await generatefile(language, code)
    // we need to run the file and sent response back
    const output = await executepy(filepath, input)
    return res.json({ filepath, output });
  }
  catch (err) {
    console.log("error", err[1]);
    const errorMessage = err.toString();
    const errorPattern = /line \d+\s+([^\n]+)/;
    const match = errorMessage.match(errorPattern);
    const realError = match ? match[0].trim() : "Unknown error occurred";

    res.status(500).json({ error: `Error: ${err.toString()}` });

  }
})

router.post("/runjs", async (req, res) => {
  try {
    const { language = "js", code = "console.log('hello world')", input } = req.body;

    console.log("CODE:", code);
    console.log("INPUT:", input);

    const filepath = await generateJsFile(language, code);

    const output = await executejs(filepath, input);

    res.json({ output });

  } catch (err) {
    console.log("JS ERROR:", err); // ✅ IMPORTANT

    res.status(500).json({
      error: String(err)   // ✅ show real error
    });
  }
});


router.post("/feedBack", async (req, res) => {
  try {
    const { token } = req.headers;
    const { name, email, message } = req.body;
    const verifying = jwt.verify(token, securityKey)
    const storingData = await feedBackSchema.create({ userId: verifying.id, name: name, email: email, message: message })
    res.send({ msg: "Thank You For Your FeedBack" })
  } catch (err) {
    console.log(err);
    res.send({ err: err })
  }
})

router.post('/rundart', async (req, res) => {
  const { language = "dart", code = "void main(){print('hello dart');}" } = req.body;

  if (code === "") {
    return res.status(400).json({ success: false, error: "Please Enter Code" });
  }
  try {
    // need to generate a py file from the request 
    const filepath = await generateDartfile(language, code)
    // we need to run the file and sent response back
    const output = await executeDart(filepath)
    return res.json({ filepath, output });
  }
  catch (err) {
    // res.status(500).json({error:`${err}`});        

    const errorPattern = / Error: ([^\n]+)\n([^\n]+)/;
    // const errorPattern =  / Error: ([^\n]+)/;
    const errorMessage = err.toString();
    const match = errorMessage.match(errorPattern);
    const realError = match ? match[0].trim() : "Unknown error occurred";

    res.status(500).json({ error: `Error: ${err}` });

  }
})

router.post('/runjava', async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Code is empty" });
  }

  try {
    const { filepath, className } = await generateJava(code);
    const output = await executeJava(filepath, className);

    res.json({ output });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      output: err.toString()
    });
  }
});

router.post("/runc", async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Please write C code" });
  }

  try {
    const { filepath, jobId } = await generateCFile(code);
    const output = await executeC(filepath, jobId);

    res.json({ output });
  } catch (err) {
    console.error("C ERROR:", err);
    res.status(500).json({ error: err.toString() });
  }
});


router.post("/runr", async (req, res) => {
  const { code } = req.body;

  if (!code) {
    return res.status(400).json({ error: "Empty code" });
  }

  try {
    const filepath = await generateR("r", code);
    const output = await executeR(filepath);
    res.json({ output });
  } catch (err) {
    res.status(500).json({ error: err });
  }
});


router.post("/chat", async (req, res) => {

  try {

    const { message, language, sessionId } = req.body
    const { token } = req.headers

    const verify = jwt.verify(token, "vatagallappasajjan")

    let session

    // if session exists continue chat
    if (sessionId) {

      session = await ChatSession.findById(sessionId)

    }

    // create new chat if not exists
    if (!session) {

      session = await ChatSession.create({
        userId: verify.id,
        messages: []
      })

    }

    const response = await fetch("http://localhost:11434/api/generate", {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        model: "tinyllama",

        prompt: `You are a professional programming tutor.

Question:${message}`,

        stream: false

      })

    })

    const data = await response.json()

    // save messages
    session.messages.push(
      { role: "user", content: message },
      { role: "ai", content: data.response }
    )

    await session.save()

    res.send({
      reply: data.response,
      sessionId: session._id
    })

  }

  catch (err) {

    console.log(err)

    res.status(500).send({ msg: "error" })

  }

})

router.get("/chat/history", async (req, res) => {
  try {
    const token = req.headers.token.split(" ")[0];
    const verify = jwt.verify(token, securityKey);

    const response = await ChatSession.find({ userId: verify.id });
    res.send(response);
  } catch (err) {
    console.log("this error is chat", err);
  }
})


router.post("/gettingUserProf", async (req, res) => {
  try {
    const token = req.headers.token.split(" ")[0]

    if (token === undefined) return res.status(404).send({
      msg: "Please Login",
    })
    const verify = jwt.verify(token, securityKey)
    const user = await userLearnProgressModel.find({ userId: verify.id })

    if (!user) return res.status(402).json({
      msg: "You're not a user"
    })
    const userProf = await User.find({ _id: verify.id })
    res.send({ data: user, myProfile: userProf })

  } catch (err) {
    console.log("this error is here", err);
    res.send({ msg: "This is learning error" })
  }
})

router.post("/updateUser", async (req, res) => {
  try {
    const token = req.headers.token.split(" ")[0];
    const data = req.body;   // ✅ FIXED

    console.log(data);

    const verify = jwt.verify(token, securityKey);
    // res.send("lskdjf")

    const fetchingData = await userLearnProgressModel.findByIdAndUpdate(
      data._id,
      { $set: data },
      { new: true }
    );

    if (!fetchingData) return res.status(402).json({
      msg: "You're not a user"
    })

    res.send({ data: fetchingData });

  } catch (err) {
    console.log("this error is updateUser", err);
    res.status(500).send({ msg: "error" }); // better practice
  }
});


router.get("/leaderboard", async (req, res) => {
  try {
    const users = await User.find({ user: { $ne: 'Admin' } });

    const rankedUsers = users.map(user => {
      const strikeRate =
        user.problemsAttemptedToday > 0
          ? (user.problemsSolvedToday / user.problemsAttemptedToday) * 100
          : 0;

      const score =
        user.totalSolved * 5 +
        user.currentStreak * 10 +
        strikeRate * 2;

      return {
        id: user._id,
        email: user.email,
        username: user.username,
        totalSolved: user.totalSolved,
        currentStreak: user.currentStreak,
        strikeRate: strikeRate.toFixed(2),
        score: Math.floor(score),
        userPhoto: user.userPhoto
      };
    });

    rankedUsers.sort((a, b) => b.score - a.score);

    res.json(rankedUsers);

  } catch (err) {
    res.status(500).json({ error: "Failed to fetch leaderboard" });
  }
});

// router.post("/updateDsa", async (req, res) => {
//   try {

//     const { token } = req.headers;
//     const { questionId } = req.body;

//     const verify = jwt.verify(token, "vatagallappasajjan");

//     const learning = await userLearnProgressModel.findOne({
//       userId: verify.id
//     });

//     const user = await userModel.findById(verify.id);

//     // check if already solved
//     if (!learning.dsaLearning.includes(questionId)) {

//       learning.dsaLearning.push(questionId);
//       await learning.save();

//       user.totalSolved += 1;
//       user.problemsSolvedToday += 1;

//       await user.save();
//     }

//     res.send({ msg: "Updated Successfully" });

//   } catch (err) {
//     console.log(err);
//     res.status(500).send({ msg: "error" });
//   }
// });

router.post("/solve-problem", async (req, res) => {
  try {

    const { questionId } = req.body;
    const token = req.headers.token.split(" ")[0];

    const verify = jwt.verify(token, securityKey);

    const user = await User.findById(verify.id);

    if (!user) {
      return res.status(404).send({ msg: "User not found" });
    }

    // Add question ONLY if not already present
    const result = await userLearnProgressModel.updateOne(
      { userId: verify.id },
      { $addToSet: { dsaLearning: Number(questionId) } }
    );

    // If modifiedCount = 1 → new question solved
    if (result.modifiedCount === 1) {

      user.totalSolved += 1;
      user.totalAttempted += 1;

      user.problemsSolvedToday += 1;
      user.problemsAttemptedToday += 1;

      // strike rate
      user.strikeRate =
        ((user.totalSolved / user.totalAttempted) * 100).toFixed(2);

      // streak logic
      const today = new Date().toDateString();

      if (user.lastSolvedDate) {

        const last = new Date(user.lastSolvedDate).toDateString();

        if (last !== today) {
          user.currentStreak += 1;
        }

      } else {
        user.currentStreak = 1;
      }

      user.lastSolvedDate = new Date();

      await user.save();
    }

    res.send({ msg: "Updated Successfully" });

  } catch (err) {
    console.log("this error is solve-problem", err);
    res.status(500).send({ msg: "Server error" });
  }
});


router.post('/register', upload.single("image"), async (req, res) => {
  const { username, email, password, cpassword, role } = req.body;
  const Img = req.file?.path;
  console.log(Img)
  if (!username || !email || !password || !cpassword && role) {
    return res.status(422).send({ Error: "Enter Completed Details for Processing" });
  }
  try {
    const userExist = await User.findOne({ email: email });

    if (userExist) {
      return res.status(421).json({ Error: "Email already exist" })
    }
    else if (password != cpassword) {
      return res.status(420).json({ Error: "Password are not matching" })
    }
    else {
      const user = new User({ userPhoto: Img, username, email, password, cpassword, role });
      await user.save();
      await userLearnProgressModel.create({ userId: user._id })
      res.status(200).json({ success: "User Register Successfully" });
    }
  } catch (err) {
    console.log(`Admin There is an Error : ${err}`);
  }
  console.log(`Your Register password is : ${password}`);
  console.log(`Your Register username is : ${username}`);
  console.log(`You are a : ${role}`);
})

// login code here
router.post("/login", async (req, res) => {
  try {

    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(403).json({ message: "Fill all fields" });
    }

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);


    if (!isMatch) {
      return res.status(402).json({ message: "Wrong password" });
    }

    const token = jwt.sign(
      { id: user._id },
      process.env.SECRET_KEY
    );


    return res.status(200).json({
      message: "Login success",
      token,
      user: user.user === "Admin" ? true : false
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Server error" });
  }
});

router.post("/verifying", async (req, res) => {
  try {
    const token = req.headers.token.split(" ")[0];
    if (!token) return res.status(404).send({
      msg: "Please Login",
    })

  } catch (err) {
    console.log(err);
    res.send({ msg: err })
  }
})

router.get('/logout', (req, res) => {
  console.log("Hello the account is logout");

  res.status(200).send('User Logout');
})

router.post("/forget-passw", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email });

    if (!user) return res.status(404).send({
      msg: "Email is dosn't exists",
    })
    const otp = Math.floor(Math.random() * 1000000);
    console.log(otp);
    const activationToken = jwt.sign({ otp, email: user.email }, securityKey);
    data = { email, otp, username: user.username };
    await sendMail(email, 'verify your otp', data)

    res.send({
      message: "Please Verify Your Otp",
      activationToken: activationToken,
    })

  } catch (err) {
    console.log("forget password err", err);
    res.send({ message: err })
  }
})

router.post("/verify", async (req, res) => {
  try {
    const activationToken = req.headers.activationtoken?.split(" ")[0];
    //  console.log(activationToken)
    if (!activationToken) {
      return res.status(400).json({ message: "Token missing" });
    }
    const { otp } = req.body;
    const verifying = jwt.verify(activationToken, securityKey);
    if (parseInt(otp) !== parseInt(verifying.otp)) return res.status(402).send({
      msg: "Please Enter valid otp"
    })

    res.send({ msg: "Otp Verifying successfully" });

  } catch (err) {
    console.log(err);
  }
})

router.post("/change-pass",async(req,res)=>{
  try{
    const token = req.headers.token?.split(" ")[0];
    const {newPassword}=req.body;
    console.log(newPassword)

    if(!token) return res.status(404).send({msg:"User Not Found"})

    const verifying=jwt.verify(token,securityKey);
    const hashedPassword = await bcrypt.hash(newPassword, 10);
  
    const user = await User.findByIdAndUpdate(
      verifying.id,
      { password: hashedPassword },
      {cpassword:hashedPassword},
      { new: true }
    );
    console.log(user)

    if (!user) {
      return res.status(404).json({ msg: "User not found" });
    }

    res.json({ msg: "Password updated successfully" });
  }catch(err){
    console.log(err);
    res.send({msg:err})
  }
})

module.exports = router