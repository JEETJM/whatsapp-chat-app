const mongoose = require("mongoose");
const Chat = require("./models/chat");

const chatData = [
  { from: "Jeet", to: "Madhu", msg: "Give me today's math homework." },
  { from: "Madhu", to: "Jeet", msg: "I will send it tomorrow morning." },

  { from: "Jeet", to: "Rahul", msg: "Have you completed the assignment?" },
  { from: "Rahul", to: "Jeet", msg: "Not yet, doing it tonight." },

  { from: "Jeet", to: "Ankita", msg: "Can you share the notes?" },
  { from: "Ankita", to: "Jeet", msg: "Yes, I'll send them in the evening." },

  { from: "Jeet", to: "Riya", msg: "Are you coming to college tomorrow?" },
  { from: "Riya", to: "Jeet", msg: "Yes, I will be there by 10 AM." },

  { from: "Jeet", to: "Sourav", msg: "What is the project status?" },
  { from: "Sourav", to: "Jeet", msg: "Almost completed, just testing left." },

  { from: "Jeet", to: "Madhu", msg: "What did the math teacher say today?" },
  { from: "Madhu", to: "Jeet", msg: "She said to revise Chapter 5." },

  { from: "Jeet", to: "Rahul", msg: "Do you know the exam date?" },
  { from: "Rahul", to: "Jeet", msg: "Yes, it is next Monday." },

  { from: "Jeet", to: "Ankita", msg: "Thanks for the notes!" },
  { from: "Ankita", to: "Jeet", msg: "You're welcome 😊" },

  // { from: "Jeet", to: "Madhu", msg: "Please send the homework photo." },
  // { from: "Madhu", to: "Jeet", msg: "Sent it on WhatsApp." }
];

async function initDB() {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/WhatsApp");
    console.log("MongoDB Connected ✅");

    const res = await Chat.insertMany(chatData);
    console.log(res.length + " chats inserted");

    await mongoose.connection.close();
    console.log("Connection closed 🔒");
  } catch (err) {
    console.log(err);
  }
}

initDB();
