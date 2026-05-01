/**
 * 1. LOAN EMI CALCULATION
 */
function updateLoan() {
    const P = parseFloat(document.getElementById('loanAmount').value);
    const R = parseFloat(document.getElementById('loanRate').value) / 12 / 100;
    const N = parseFloat(document.getElementById('loanTenure').value) * 12;

    if (P > 0 && R > 0 && N > 0) {
        const emi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
        document.getElementById('emiResult').innerText = `Monthly EMI: ₹${Math.round(emi).toLocaleString()}`;
    } else {
        alert("Please enter valid Loan details.");
    }
}

/**
 * 2. SIP WEALTH CALCULATION
 */
function updateSip() {
    const p = parseFloat(document.getElementById('monthlySip').value);
    const annualRate = parseFloat(document.getElementById('sipRate').value);
    const years = parseFloat(document.getElementById('sipTenure').value);

    if (p > 0 && annualRate >= 0 && years > 0) {
        const r = (annualRate / 100) / 12;
        const n = years * 12;
        let fv = (r === 0) ? (p * n) : (p * ((Math.pow(1 + r, n) - 1) / r) * (1 + r));
        document.getElementById('sipResult').innerText = `Future Value: ₹${Math.round(fv).toLocaleString()}`;
    } else {
        alert("Please enter valid SIP details.");
    }
}

/**
 * 3. BACKEND CHATBOT LOGIC
 */
async function sendMessage() {
    const input = document.getElementById('chatInput');
    const chatWindow = document.getElementById('chat-window');
    const userText = input.value.trim();

    if (!userText) return;

    // 1. Show User Message
    chatWindow.innerHTML += `<div style="text-align:right; margin:10px; color:#2563eb; font-family: sans-serif;"><b>You:</b> ${userText}</div>`;
    input.value = "";

    // 2. Create "Thinking" bubble
    const botDiv = document.createElement('div');
    botDiv.style.cssText = 'background:#f1f5f9; padding:12px; border-radius:12px; margin-bottom:10px; width:fit-content; font-family:sans-serif;';
    botDiv.innerText = "AI is thinking...";
    chatWindow.appendChild(botDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight;

    try {
        // 3. IMPORTANT: Talk to your LOCAL BACKEND (Port 3000)
        const response = await fetch("http://localhost:3000/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ message: userText }) 
        });

        const data = await response.json();

        if (data.reply) {
            // 4. Show the AI's reply from the backend
            botDiv.innerText = data.reply;
        } else if (data.error) {
            botDiv.style.color = "red";
            botDiv.innerText = "Error: " + data.error;
        }

    } catch (error) {
        console.error("Connection Error:", error);
        botDiv.style.color = "red";
        botDiv.innerText = "Connection Failed. Is your Node.js server running in the terminal?";
    }

    chatWindow.scrollTop = chatWindow.scrollHeight;
}
