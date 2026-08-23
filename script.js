// ==================== PAGE NAVIGATION ====================
function showPage(pageName) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    const page = document.getElementById(pageName);
    if (page) {
        page.classList.add('active');
    }
}

function switchTab(tabName) {
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    const tab = document.getElementById(tabName + 'Tab');
    if (tab) {
        tab.classList.add('active');
    }

    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));

    const activeNav = document.querySelector(`.nav-item[onclick="switchTab('${tabName}')"]`);
    if (activeNav) {
        activeNav.classList.add('active');
    }
}

// ==================== SIDEBAR TOGGLE ====================
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) {
        sidebar.classList.toggle('open');
    }
}

// ==================== AUTHENTICATION ====================
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email && password) {
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', email.split('@')[0]);
        localStorage.setItem('userPlan', 'Pro');
        localStorage.setItem('isLoggedIn', 'true');

        showPage('appPage');
        updateUserInfo();
        showAlert('Welcome back! 🎉');

        // Clear form
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
    } else {
        showAlert('Please fill in all fields');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupPasswordConfirm').value;

    if (password !== confirmPassword) {
        showAlert('Passwords do not match!');
        return;
    }

    if (name && email && password) {
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        localStorage.setItem('userPlan', 'Pro');
        localStorage.setItem('isLoggedIn', 'true');

        showPage('appPage');
        updateUserInfo();
        showAlert('Account created successfully! 🎉');

        // Clear form
        document.getElementById('signupName').value = '';
        document.getElementById('signupEmail').value = '';
        document.getElementById('signupPassword').value = '';
        document.getElementById('signupPasswordConfirm').value = '';
    } else {
        showAlert('Please fill in all fields');
    }
}

function handleLogout() {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('userPlan');
    localStorage.removeItem('isLoggedIn');
    showPage('landingPage');
    showAlert('Logged out successfully!');
}

// ==================== USER INFO ====================
function updateUserInfo() {
    const userName = localStorage.getItem('userName') || 'John Doe';
    const userEmail = localStorage.getItem('userEmail') || 'john@example.com';
    const userPlan = localStorage.getItem('userPlan') || 'Pro';

    const nameElement = document.getElementById('userName');
    const emailElement = document.getElementById('userEmail');
    const planElement = document.getElementById('userPlan');

    if (nameElement) nameElement.textContent = userName;
    if (emailElement) emailElement.textContent = userEmail;
    if (planElement) planElement.textContent = userPlan;
}

// ==================== CHAT FUNCTIONALITY ====================
let chatHistory = [];

function sendMessage() {
    const input = document.getElementById('promptInput');
    const message = input.value.trim();

    if (!message) {
        showAlert('Please type a message');
        return;
    }

    const chatHistoryDiv = document.getElementById('chatHistory');
    const welcome = chatHistoryDiv.querySelector('.welcome-message');
    if (welcome) {
        welcome.remove();
    }

    // Add user message
    const userMessageDiv = document.createElement('div');
    userMessageDiv.style.marginBottom = '16px';
    userMessageDiv.style.textAlign = 'right';

    const userBubble = document.createElement('div');
    userBubble.style.display = 'inline-block';
    userBubble.style.maxWidth = '70%';
    userBubble.style.padding = '12px 16px';
    userBubble.style.borderRadius = '12px';
    userBubble.style.background = 'linear-gradient(135deg, #7c5cff, #00d4ff)';
    userBubble.style.color = 'white';
    userBubble.style.textAlign = 'left';
    userBubble.style.wordWrap = 'break-word';
    userBubble.textContent = message;

    userMessageDiv.appendChild(userBubble);
    chatHistoryDiv.appendChild(userMessageDiv);

    chatHistory.push({ role: 'user', content: message });
    input.value = '';

    // Show typing indicator
    const typingDiv = document.createElement('div');
    typingDiv.style.marginBottom = '16px';
    typingDiv.id = 'typingIndicator';

    const typingBubble = document.createElement('div');
    typingBubble.style.display = 'inline-block';
    typingBubble.style.padding = '12px 16px';
    typingBubble.style.borderRadius = '12px';
    typingBubble.style.background = 'rgba(124, 92, 255, 0.2)';
    typingBubble.style.color = '#b0b8d4';
    typingBubble.style.border = '1px solid #2d3561';
    typingBubble.innerHTML = '<span class="typing">Nova is thinking</span><span>.</span><span>.</span><span>.</span>';

    typingDiv.appendChild(typingBubble);
    chatHistoryDiv.appendChild(typingDiv);

    chatHistoryDiv.scrollTop = chatHistoryDiv.scrollHeight;

    // Simulate AI response
    setTimeout(() => {
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) typingIndicator.remove();

        const responses = [
            "That's a great question! I'm here to help with that. 🤖",
            "Absolutely! I can assist you with that. Let me process this for you. ✨",
            "I understand what you're asking. Here's what I think: That's interesting! I'd be happy to help. 💡",
            "Great request! I'm working on that for you. Give me a moment. 🚀",
            "I've got you covered. Let me help you with that! 🎯"
        ];

        const randomResponse = responses[Math.floor(Math.random() * responses.length)];

        const aiMessageDiv = document.createElement('div');
        aiMessageDiv.style.marginBottom = '16px';
        aiMessageDiv.style.textAlign = 'left';

        const aiBubble = document.createElement('div');
        aiBubble.style.display = 'inline-block';
        aiBubble.style.maxWidth = '70%';
        aiBubble.style.padding = '12px 16px';
        aiBubble.style.borderRadius = '12px';
        aiBubble.style.background = 'rgba(124, 92, 255, 0.2)';
        aiBubble.style.color = '#b0b8d4';
        aiBubble.style.border = '1px solid #2d3561';
        aiBubble.style.wordWrap = 'break-word';
        aiBubble.textContent = randomResponse;

        aiMessageDiv.appendChild(aiBubble);
        chatHistoryDiv.appendChild(aiMessageDiv);

        chatHistory.push({ role: 'assistant', content: randomResponse });
        chatHistoryDiv.scrollTop = chatHistoryDiv.scrollHeight;
    }, 1000 + Math.random() * 1000);
}

function handlePromptKeypress(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        sendMessage();
    }
}

// ==================== RESEARCH ====================
function performResearch() {
    const query = document.getElementById('researchQuery').value.trim();

    if (!query) {
        showAlert('Please enter a research query');
        return;
    }

    const resultsDiv = document.getElementById('researchResults');
    resultsDiv.innerHTML = `<div style="text-align: center; padding: 20px;">
        <p style="font-size: 24px; margin-bottom: 16px;">🔍 Researching: <strong>${escapeHtml(query)}</strong></p>
        <div style="display: inline-block; margin: 16px 0;">
            <div style="width: 40px; height: 40px; border: 4px solid rgba(124, 92, 255, 0.2); border-top-color: #7c5cff; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
        <p style="color: #b0b8d4; margin-top: 16px; font-size: 14px;">Processing your research request...</p>
    </div>`;

    setTimeout(() => {
        const sources = [
            { title: 'Source 1: Advanced Research Database', snippet: 'Found comprehensive information related to your query...' },
            { title: 'Source 2: Knowledge Base', snippet: 'Additional insights and data points relevant to your topic...' },
            { title: 'Source 3: Expert Analysis', snippet: 'Expert perspectives and detailed analysis on this subject...' }
        ];

        let html = '<div style="padding: 16px;">';
        sources.forEach((source, index) => {
            html += `
                <div style="margin-bottom: 16px; padding: 16px; background: rgba(124, 92, 255, 0.1); border: 1px solid #2d3561; border-radius: 10px;">
                    <h4 style="color: #00d4ff; margin-bottom: 8px;">📰 ${source.title}</h4>
                    <p style="color: #b0b8d4; font-size: 14px;">${source.snippet}</p>
                </div>
            `;
        });
        html += '</div>';

        resultsDiv.innerHTML = html;
    }, 2000);

    showAlert('Research in progress! This would connect to real APIs. 🔍');
}

// ==================== CODE GENERATION ====================
function generateCode() {
    const language = document.getElementById('codeLanguage').value;
    const prompt = document.getElementById('codePrompt').value.trim();

    if (!prompt) {
        showAlert('Please describe the code you want');
        return;
    }

    const output = document.getElementById('codeOutput');
    output.innerHTML = `<div style="text-align: center; padding: 20px;">
        <p style="font-size: 18px; margin-bottom: 16px;">💻 Generating ${language} code...</p>
        <div style="display: inline-block; margin: 16px 0;">
            <div style="width: 40px; height: 40px; border: 4px solid rgba(124, 92, 255, 0.2); border-top-color: #7c5cff; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
    </div>`;

    setTimeout(() => {
        const codeExamples = {
            'Python': `# Example Python Function
def hello_world():
    print("Hello, World!")
    return "Success"

if __name__ == "__main__":
    result = hello_world()
    print(result)`,

            'JavaScript': `// Example JavaScript Function
function helloWorld() {
    console.log("Hello, World!");
    return "Success";
}

helloWorld();`,

            'Java': `// Example Java Program
public class HelloWorld {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}`,

            'C++': `// Example C++ Program
#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,

            'HTML/CSS': `<!-- Example HTML -->
<div class="container">
    <h1>Hello, World!</h1>
    <p>Welcome to web development</p>
</div>

<style>
    .container { text-align: center; }
</style>`,

            'SQL': `-- Example SQL Query
SELECT * FROM users 
WHERE active = true 
ORDER BY created_at DESC 
LIMIT 10;`
        };

        const code = codeExamples[language] || `// Generated code for ${language}`;

        output.innerHTML = `<div style="text-align: left; padding: 16px;">
            <h4 style="color: #00d4ff; margin-bottom: 12px;">📄 Generated ${language} Code:</h4>
            <pre style="background: rgba(5, 6, 9, 0.8); padding: 16px; border-radius: 10px; overflow-x: auto; color: #00d4ff; font-family: 'Courier New', monospace; font-size: 12px; line-height: 1.6;">${escapeHtml(code)}</pre>
            <button class="btn-primary" style="margin-top: 16px;" onclick="copyToClipboard(\`${code.replace(/`/g, '\\`')}\`)">📋 Copy Code</button>
        </div>`;
    }, 1500);

    showAlert(`Generating ${language} code... This would use AI APIs in production.`);
}

// ==================== WEBSITE BUILDER ====================
function generateWebsite() {
    const prompt = document.getElementById('websitePrompt').value.trim();

    if (!prompt) {
        showAlert('Please describe the website you want');
        return;
    }

    const preview = document.getElementById('websitePreview');
    preview.innerHTML = `<div style="text-align: center; padding: 20px;">
        <p style="font-size: 18px; margin-bottom: 16px;">🌐 Building your website...</p>
        <div style="display: inline-block; margin: 16px 0;">
            <div style="width: 40px; height: 40px; border: 4px solid rgba(124, 92, 255, 0.2); border-top-color: #7c5cff; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
    </div>`;

    setTimeout(() => {
        preview.innerHTML = `<div style="padding: 24px; text-align: center;">
            <div style="background: rgba(124, 92, 255, 0.1); border: 1px solid #2d3561; border-radius: 12px; padding: 40px; margin-bottom: 16px;">
                <h2 style="color: #00d4ff; margin-bottom: 12px;">🎨 Website Preview</h2>
                <p style="color: #b0b8d4; margin-bottom: 16px;">For: ${escapeHtml(prompt)}</p>
                <div style="background: white; color: #333; padding: 20px; border-radius: 8px; margin: 16px 0;">
                    <h1>Welcome to Your Website</h1>
                    <p>This is a preview of your AI-generated website.</p>
                    <button style="padding: 10px 20px; background: #7c5cff; color: white; border: none; border-radius: 6px; cursor: pointer;">Learn More</button>
                </div>
                <p style="color: #b0b8d4; font-size: 12px; margin-top: 16px;">Full website generation requires backend API integration</p>
            </div>
        </div>`;
    }, 2000);

    showAlert('Website building in progress! 🌐');
}

// ==================== IMAGE GENERATION ====================
function generateImage() {
    const prompt = document.getElementById('imagePrompt').value.trim();
    const style = document.getElementById('imageStyle').value;

    if (!prompt) {
        showAlert('Please describe the image you want');
        return;
    }

    const output = document.getElementById('imageOutput');
    output.innerHTML = `<div style="text-align: center; padding: 20px;">
        <p style="font-size: 18px; margin-bottom: 16px;">🎨 Generating ${style} image...</p>
        <div style="display: inline-block; margin: 16px 0;">
            <div style="width: 40px; height: 40px; border: 4px solid rgba(124, 92, 255, 0.2); border-top-color: #7c5cff; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
    </div>`;

    setTimeout(() => {
        output.innerHTML = `<div style="padding: 24px; text-align: center;">
            <div style="background: linear-gradient(135deg, #7c5cff, #00d4ff); border-radius: 12px; width: 100%; height: 300px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px;">
                <div style="text-align: center; color: white;">
                    <p style="font-size: 48px; margin-bottom: 12px;">🖼️</p>
                    <p style="font-size: 16px; font-weight: 600;">${escapeHtml(prompt)}</p>
                    <p style="font-size: 12px; margin-top: 8px;">Style: ${style}</p>
                </div>
            </div>
            <p style="color: #b0b8d4; font-size: 12px;">This is a placeholder. Real image generation uses DALL-E, Midjourney, or Stable Diffusion APIs.</p>
        </div>`;
    }, 2000);

    showAlert(`Generating ${style} image from your description! 🎨`);
}

// ==================== VIDEO GENERATION ====================
function generateVideo() {
    const prompt = document.getElementById('videoPrompt').value.trim();
    const duration = document.getElementById('videoDuration').value;

    if (!prompt) {
        showAlert('Please describe the video you want');
        return;
    }

    const output = document.getElementById('videoOutput');
    output.innerHTML = `<div style="text-align: center; padding: 20px;">
        <p style="font-size: 18px; margin-bottom: 16px;">🎬 Generating ${duration}s video...</p>
        <div style="display: inline-block; margin: 16px 0;">
            <div style="width: 40px; height: 40px; border: 4px solid rgba(124, 92, 255, 0.2); border-top-color: #7c5cff; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto;"></div>
        </div>
    </div>`;

    setTimeout(() => {
        output.innerHTML = `<div style="padding: 24px; text-align: center;">
            <div style="background: linear-gradient(135deg, #ff006e, #ff4b9e); border-radius: 12px; width: 100%; height: 300px; display: flex; align-items: center; justify-content: center; margin-bottom: 16px; position: relative;">
                <button style="width: 80px; height: 80px; border-radius: 50%; background: white; border: none; cursor: pointer; font-size: 40px; box-shadow: 0 4px 12px rgba(0,0,0,0.3);" onclick="showAlert('Video playback demo - Real videos would be generated by API')">▶️</button>
            </div>
            <div style="background: rgba(124, 92, 255, 0.1); border: 1px solid #2d3561; border-radius: 10px; padding: 16px;">
                <p style="color: #00d4ff; margin-bottom: 8px; font-weight: 600;">📹 Video Details:</p>
                <p style="color: #b0b8d4; font-size: 12px; margin-bottom: 4px;">Prompt: ${escapeHtml(prompt)}</p>
                <p style="color: #b0b8d4; font-size: 12px;">Duration: ${duration} seconds</p>
            </div>
            <p style="color: #b0b8d4; font-size: 12px; margin-top: 16px;">Real video generation uses Synthesia, Runway, or similar APIs</p>
        </div>`;
    }, 2500);

    showAlert(`Generating ${duration}s video! This would use video generation APIs. 🎬`);
}

// ==================== FILE HANDLING ====================
function handleFileDrop(event) {
    event.preventDefault();
    const files = event.dataTransfer.files;
    processFiles(files);
}

function handleFileSelect(event) {
    const files = event.target.files;
    processFiles(files);
}

function processFiles(files) {
    if (files.length === 0) {
        showAlert('No files selected');
        return;
    }

    const filesList = document.getElementById('filesList');
    filesList.innerHTML = '';

    for (let file of files) {
        const fileItem = document.createElement('div');
        fileItem.style.display = 'flex';
        fileItem.style.justifyContent = 'space-between';
        fileItem.style.alignItems = 'center';
        fileItem.style.padding = '16px';
        fileItem.style.background = 'rgba(124, 92, 255, 0.1)';
        fileItem.style.border = '1px solid #2d3561';
        fileItem.style.borderRadius = '10px';
        fileItem.style.marginBottom = '12px';

        const info = document.createElement('div');
        info.innerHTML = `
            <p style="color: #ffffff; margin-bottom: 4px;"><strong>📄 ${escapeHtml(file.name)}</strong></p>
            <p style="color: #b0b8d4; font-size: 12px;">${(file.size / 1024).toFixed(2)} KB</p>
        `;

        const removeBtn = document.createElement('button');
        removeBtn.textContent = '✕';
        removeBtn.style.background = 'rgba(255, 71, 87, 0.2)';
        removeBtn.style.border = '1px solid #ff6b7a';
        removeBtn.style.borderRadius = '6px';
        removeBtn.style.color = '#ff6b7a';
        removeBtn.style.padding = '8px 12px';
        removeBtn.style.cursor = 'pointer';
        removeBtn.style.transition = 'all 0.3s ease';
        removeBtn.onclick = () => {
            fileItem.remove();
            showAlert(`Removed: ${file.name}`);
        };

        removeBtn.onmouseover = () => {
            removeBtn.style.background = 'rgba(255, 71, 87, 0.3)';
        };
        removeBtn.onmouseout = () => {
            removeBtn.style.background = 'rgba(255, 71, 87, 0.2)';
        };

        fileItem.appendChild(info);
        fileItem.appendChild(removeBtn);
        filesList.appendChild(fileItem);
    }

    showAlert(`${files.length} file(s) added successfully! 📁`);
}

// ==================== UTILITY FUNCTIONS ====================
function showAlert(message) {
    const alert = document.createElement('div');
    alert.style.position = 'fixed';
    alert.style.bottom = '20px';
    alert.style.right = '20px';
    alert.style.background = 'linear-gradient(135deg, #7c5cff, #00d4ff)';
    alert.style.color = 'white';
    alert.style.padding = '16px 24px';
    alert.style.borderRadius = '10px';
    alert.style.boxShadow = '0 8px 24px rgba(124, 92, 255, 0.3)';
    alert.style.zIndex = '9999';
    alert.style.animation = 'slideIn 0.3s ease';
    alert.style.fontWeight = '600';
    alert.style.maxWidth = '300px';
    alert.textContent = message;

    document.body.appendChild(alert);

    setTimeout(() => {
        alert.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alert.remove(), 300);
    }, 3000);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showAlert('Code copied to clipboard! 📋');
    }).catch(() => {
        showAlert('Failed to copy code');
    });
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// ==================== ANIMATIONS ====================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @keyframes spin {
        from {
            transform: rotate(0deg);
        }
        to {
            transform: rotate(360deg);
        }
    }

    .typing {
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    showPage('landingPage');

    const firstTab = document.getElementById('chatTab');
    if (firstTab) {
        firstTab.classList.add('active');
    }

    const firstNav = document.querySelector('.nav-item');
    if (firstNav) {
        firstNav.classList.add('active');
    }

    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        showPage('appPage');
        updateUserInfo();
    }
});
