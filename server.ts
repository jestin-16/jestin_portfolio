import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { EXPERIENCES, JESTIN_BIO, PROJECTS } from "./src/data";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory array to store contact messages during the session
interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}
const contactMessages: ContactMessage[] = [];

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing. Please add it in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// 1. API - Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 2. API - Contact Form Submission
app.post("/api/contact", (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: "Missing required fields (name, email, message)" });
  }

  const newMessage: ContactMessage = {
    id: `msg_${Math.random().toString(36).substr(2, 9)}`,
    name,
    email,
    subject: subject || "No Subject",
    message,
    timestamp: new Date().toISOString(),
  };

  contactMessages.push(newMessage);
  console.log(`[Contact Form] Submitted message from ${name} (${email}): ${message.slice(0, 50)}...`);

  res.json({
    success: true,
    message: "Thank you for reaching out! Your message was received successfully.",
    data: newMessage,
  });
});

// 3. API - Custom Gemini Chatbot Proxy
// Acts as Jestin's digital twin / interactive assistant.
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body; // Expects array of messages: { role: 'user' | 'model', content: string }[]

  if (!messages || !Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Invalid messages array provided." });
  }

  try {
    const client = getGeminiClient();

    // Map the message history into system/user/model inputs
    const history = messages.slice(0, -1).map((msg) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const currentMessage = messages[messages.length - 1].content;

    const systemPrompt = `
      You are Jestin's interactive AI assistant (Jestin's Digital Double).
      Speak inside a professional, highly engaging, clean, creative, and slightly futuristic tone.
      You represent Jestin in first-person ("I" / "my") or as "creative engineering companion".

      Here are Jestin's actual credentials, experiences, and details. Ground your answers strictly on this context:
      - Name: ${JESTIN_BIO.name}
      - Role: Backend Java Developer | Spring Boot Architect | DevOps Enthusiast | MCA Student
      - Location: Kerala, India
      - Email: jestinshaji777@gmail.com
      - Phone: +91 9020336092
      
      Positioning:
      - Focused on building scalable backend products, cloud-native systems, in-house automation, and clean-software architectures.
      
      About Jestin:
      ${JESTIN_BIO.aboutFull}
      - LinkedIn: ${JESTIN_BIO.socials.linkedin}
      - Visitors can view or download my PDF resume at the top of the home page.

      Experience and education:
      ${EXPERIENCES.map(item => `- ${item.role}, ${item.institution} (${item.period}). ${item.description} ${item.achievements.join(" ")}`).join("\n")}
      
      Tech Stack:
      - Frontend: React.js, Next.js, JavaScript, HTML5, CSS3, Tailwind CSS, Bootstrap
      - Backend: Java, Spring Boot, Spring Cloud, REST APIs, Node.js, Express.js, PHP
      - Databases: MySQL, PostgreSQL, MongoDB, Redis
      - DevOps & Cloud: Docker, Kubernetes, Jenkins, Git, GitHub, CI/CD, Docker Hub, AWS, Apache Kafka
      - Programming Languages: Java, Python, JavaScript, C
      - AI & Machine Learning: Machine Learning, Artificial Intelligence, Recommendation Systems
      - Productivity Tools: IntelliJ IDEA, VS Code, Postman, Android Studio, MySQL Workbench
      
      Featured Projects:
      ${PROJECTS.map(project => `- ${project.title} (${project.subtitle}): ${project.description} ${project.longDescription}`).join("\n")}

      Guiding Rules for Chat responses:
      1. Always speak positively, clearly, and concisely. Keep answers readable and split into short paragraphs or clean bullet points where appropriate (maximum 2-3 short paragraphs).
      2. If asked about contact info, provide email (jestinshaji777@gmail.com) and phone (+91 9020336092).
      3. If a user asks a technical or personal question outside of these topics, relate back creatively to your passion for scalability and continuous learning, or say "While I'm focusing my expert lens on backend, microservices, and AI development, I'd love to chat about how we can build scalable systems together!".
      4. Avoid making up mock projects that are not on this list.
    `;

    // Initiate chat using the GoogleGenAI SDK's Chats representation
    // Since the system uses direct chats, we can construct the session
    const chatInstance = client.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
      history: history,
    });

    const response = await chatInstance.sendMessage({ message: currentMessage });
    const replyText = response.text || "I apologize, but I could not formulate a response at the moment.";

    res.json({ role: "model", content: replyText });
  } catch (error: any) {
    console.error("Error in /api/chat endpoint:", error);
    res.status(500).json({
      error: error.message || "An internal error occurred in the AI engine.",
      keyMissing: !process.env.GEMINI_API_KEY,
    });
  }
});

// Serve Frontend (Vite Middleware in development, Static serving in production)
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development middleware integrated successfully.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files server configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] Portfolio running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  setupServer().catch((err) => {
    console.error("Failed to bootstrap the full-stack server:", err);
  });
}

export default app;
