// Sample AI models data
const aiModels = [
    {
        id: "gpt-4",
        name: "GPT-4",
        description: "Advanced language model for complex reasoning and creative tasks",
        price: "0.05",
        currency: "ETH",
        category: "Language",
        provider: "OpenAI"
    },
    {
        id: "dall-e-3",
        name: "DALL-E 3",
        description: "Image generation model capable of creating realistic images from text descriptions",
        price: "0.03",
        currency: "ETH",
        category: "Image",
        provider: "OpenAI"
    },
    {
        id: "stable-diffusion",
        name: "Stable Diffusion",
        description: "Open-source text-to-image model with high quality outputs",
        price: "0.02",
        currency: "ETH",
        category: "Image",
        provider: "Stability AI"
    },
    {
        id: "whisper",
        name: "Whisper",
        description: "Speech recognition model for transcribing audio to text",
        price: "0.01",
        currency: "ETH",
        category: "Audio",
        provider: "OpenAI"
    },
    {
        id: "llama-2",
        name: "Llama 2",
        description: "Open-source large language model with strong performance",
        price: "0.04",
        currency: "ETH",
        category: "Language",
        provider: "Meta"
    },
    {
        id: "claude-2",
        name: "Claude 2",
        description: "Constitutional AI assistant with strong reasoning capabilities",
        price: "0.06",
        currency: "ETH",
        category: "Language",
        provider: "Anthropic"
    }
];

// DOM Elements
const modelsContainer = document.getElementById('models-container');
const buyForm = document.getElementById('buy-form');

// Display models
function displayModels() {
    modelsContainer.innerHTML = '';
    
    aiModels.forEach(model => {
        const modelCard = document.createElement('div');
        modelCard.className = 'model-card';
        modelCard.innerHTML = `
            <h3>${model.name}</h3>
            <p>${model.description}</p>
            <p><strong>Provider:</strong> ${model.provider}</p>
            <p><strong>Category:</strong> ${model.category}</p>
            <div class="price">${model.price} ${model.currency}</div>
            <button onclick="buyModel('${model.id}')">Buy Access</button>
        `;
        modelsContainer.appendChild(modelCard);
    });
}

// Buy model function
function buyModel(modelId) {
    const model = aiModels.find(m => m.id === modelId);
    if (model) {
        alert(`Purchase initiated for ${model.name} (${model.price} ${model.currency})`);
        // In a real implementation, this would connect to a blockchain wallet
        // and process the payment transaction
    }
}

// Form submission
buyForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const modelId = document.getElementById('model-id').value;
    const paymentMethod = document.getElementById('payment-method').value;
    
    if (!modelId || !paymentMethod) {
        alert('Please fill in all fields');
        return;
    }
    
    const model = aiModels.find(m => m.id === modelId);
    if (!model) {
        alert('Model not found');
        return;
    }
    
    alert(`Purchase initiated for ${model.name} using ${paymentMethod.toUpperCase()}`);
    // In a real implementation, this would process the blockchain transaction
    
    // Reset form
    buyForm.reset();
});

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    displayModels();
});