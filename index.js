require("dotenv").config();

const express = require("express");
const path = require("path");
const methodOverride = require("method-override");
const mongoose = require("mongoose");
const Chat = require("./models/chat");

const app = express();
const port = process.env.PORT || 8080;
const mongoUrl = process.env.MONGO_URL || "mongodb://127.0.0.1:27017/WhatsApp";

// ================= MIDDLEWARE =================
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// ================= VIEW ENGINE =================
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// ================= HOME REDIRECT =================
app.get("/", (req, res) => {
  res.redirect("/chats");
});

// ================= SHOW ALL CHATS =================
app.get("/chats", async (req, res, next) => {
  try {
    const chats = await Chat.find().sort({ updated_at: -1 });

    const formattedChats = chats.map((chat) => {
      const createdDate = chat.created_at || chat.createdAt || new Date();
      const updatedDate = chat.updated_at || chat.updatedAt || new Date();

      return {
        ...chat.toObject(),
        sentTime: createdDate.toLocaleTimeString("en-GB"),
        sentDate: createdDate
          .toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
          .replace(/, /g, " - "),
        editTime: updatedDate.toLocaleTimeString("en-GB"),
        editDate: updatedDate
          .toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "2-digit",
            year: "numeric",
          })
          .replace(/, /g, " - "),
      };
    });

    res.render("index", { chats: formattedChats });
  } catch (err) {
    next(err);
  }
});

// ================= NEW CHAT FORM =================
app.get("/chats/new", (req, res) => {
  res.render("newchats");
});

// ================= CREATE CHAT =================
app.post("/chats", async (req, res, next) => {
  try {
    const { from, to, msg } = req.body;

    await Chat.create({
      from,
      to,
      msg,
      created_at: new Date(),
      updated_at: new Date(),
    });

    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

// ================= EDIT CHAT FORM =================
app.get("/chats/:id/edit", async (req, res, next) => {
  try {
    const chat = await Chat.findById(req.params.id);

    if (!chat) {
      return res.status(404).send("❌ Chat not found");
    }

    res.render("edit", { chat });
  } catch (err) {
    next(err);
  }
});

// ================= UPDATE CHAT =================
app.put("/chats/:id", async (req, res, next) => {
  try {
    await Chat.findByIdAndUpdate(
      req.params.id,
      {
        msg: req.body.msg,
        updated_at: new Date(),
      },
      { runValidators: true }
    );

    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

// ================= DELETE CHAT =================
app.delete("/chats/:id", async (req, res, next) => {
  try {
    await Chat.findByIdAndDelete(req.params.id);
    res.redirect("/chats");
  } catch (err) {
    next(err);
  }
});

// ================= ERROR HANDLER =================
app.use((err, req, res, next) => {
  console.log("❌ ERROR:", err);

  if (err.name === "ValidationError") {
    return res.status(400).send("❌ Validation failed");
  }

  if (err.name === "CastError") {
    return res.status(400).send("❌ Invalid chat ID");
  }

  res.status(500).send("❌ Something went wrong");
});

// ================= DB + SERVER =================
mongoose
  .connect(mongoUrl)
  .then(() => {
    console.log("✅ MongoDB Connected Successfully");

    app.listen(port, () => {
      console.log(`🚀 Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.log("❌ MongoDB Connection Failed:", err.message);
  });