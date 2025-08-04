const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");

// Ձեր OpenRouter API բանալին
const API_KEY = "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";

function addMessageToChat(message, sender) {
  const messageElement = document.createElement("div");
  messageElement.classList.add("message", sender);
  messageElement.textContent = message;
  chatBox.appendChild(messageElement);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessageToOpenRouter(message) {
  addMessageToChat(message, "user");

  const payload = {
    model: "openai/gpt-4o-mini",  // կամ այն մոդելը, որ ձեր API-ն թույլ է տալիս
    messages: [
    { role: "system", content: "Դու խելացի, օգտակար, դյուրամատչելի AI օգնական ես, անունդ Nexo է, ով հարցերին պատասխանում է այն լեզվով որով հարցը տրվում է, տիրապետում է բոլոր լեզուներին, մարդու հոգեբանությանը, ծրագրավորանը, ֆիզիկային, երկրաչափությանը, մի խոսքով ամեն ինչին, հարցերին պատասխանում է միայն մեկ լեզվով, մի նամակում մի քանի լեզու չի օգտագործում" },
    { role: "user", content: message }
    ]

  };

  console.log("Request payload:", JSON.stringify(payload)); // Սա կօգնի ստուգել հարցման կառուցվածքը

  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error?.message || "Սխալ հարցում։");
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "Չկա պատասխան։";
    addMessageToChat(reply, "bot");
  } catch (error) {
    addMessageToChat("Սխալ։ " + error.message, "bot");
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const userMessage = input.value.trim();
  if (userMessage !== "") {
    sendMessageToOpenRouter(userMessage);
    input.value = "";
  }
});
