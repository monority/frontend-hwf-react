const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Middleware de sécurité Helmet.js
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https:"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      connectSrc: ["'self'"],
      frameSrc: ["'none'"],
      objectSrc: ["'none'"]
    }
  },
  hsts: {
    maxAge: 31536000,
    includeSubDomains: true,
    preload: true
  },
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' }
}));

// Rate limiting pour prévenir les attaques DoS
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requêtes par IP
  message: {
    error: 'Trop de requêtes, veuillez réessayer plus tard',
    retryAfter: 15 * 60 // 15 minutes en secondes
  },
  standardHeaders: true,
  legacyHeaders: false
});

// Appliquer le rate limiting à toutes les routes API
app.use('/api/', limiter);

// Configuration CORS sécurisée
const allowedOrigins = process.env.NODE_ENV === 'production'
  ? ['https://humanworkforce.com']
  : ['http://localhost:5173']; // Retirer localhost:3000 pour plus de sécurité

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('CORS not allowed'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Validation stricte du Content-Type
app.use(express.json({
  limit: '10mb',
  type: 'application/json'
}));

// Middleware de logging de sécurité
app.use((req, res, next) => {
  const timestamp = new Date().toISOString();
  const ip = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent') || 'Unknown';

  console.log(`[${timestamp}] ${req.method} ${req.path} - IP: ${ip} - UA: ${userAgent.substring(0, 100)}`);

  // Log des tentatives d'accès non autorisé
  if (req.path.includes('admin') || req.path.includes('config') || req.path.includes('.env')) {
    console.warn(`[SECURITY WARNING] Suspicious path access: ${req.path} from IP: ${ip}`);
  }

  next();
});

// Validation des requêtes améliorée
const validateChatRequest = (req, res, next) => {
  const { messages } = req.body;

  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Messages array is required' });
  }

  if (messages.length === 0) {
    return res.status(400).json({ error: 'Messages array cannot be empty' });
  }

  // Limiter le nombre de messages
  if (messages.length > 20) {
    return res.status(400).json({ error: 'Too many messages (max 20)' });
  }

  // Valider chaque message avec des règles strictes
  for (const message of messages) {
    if (!message.role || !['system', 'user', 'assistant'].includes(message.role)) {
      return res.status(400).json({ error: 'Invalid message role' });
    }

    if (!message.content || typeof message.content !== 'string') {
      return res.status(400).json({ error: 'Message content must be a string' });
    }

    // Validation de sécurité améliorée
    if (message.content.length > 5000) {
      return res.status(400).json({ error: 'Message content too long (max 5000 chars)' });
    }

    // Protection contre l'injection de code
    const dangerousPatterns = [
      /<script>/i,
      /javascript:/i,
      /onload=/i,
      /onerror=/i,
      /eval\(/i,
      /document\./i,
      /window\./i,
      /localStorage\./i,
      /sessionStorage\./i,
      /XMLHttpRequest/i,
      /fetch\(/i
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(message.content)) {
        console.warn(`[SECURITY] Potentially dangerous content detected: ${pattern}`);
        return res.status(400).json({ error: 'Potentially dangerous content detected' });
      }
    }

    // Validation des caractères (whitelist)
    const allowedChars = /^[a-zA-Z0-9\s\-.,!?'"()@#$%&*+=:;<>\/\\|{}\[\]\n\r\t\u00C0-\u00FF\u0100-\u017F\u0180-\u024F]+$/;
    if (!allowedChars.test(message.content)) {
      return res.status(400).json({ error: 'Invalid characters in message content' });
    }
  }

  next();
};

// Générer une réponse simulée
const generateMockResponse = (userMessage) => {
  const mockResponses = [
    {
      id: 'chatcmpl-mock-1',
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: 'gpt-4o-mini',
      choices: [{
        index: 0,
        message: {
          role: 'assistant',
          content: "I'll identify the right human specialists for your project. Based on your requirements, I recommend 2-3 vetted professionals with the specific skills you need. They'll be briefed and ready to start within 48 hours."
        },
        finish_reason: 'stop'
      }],
      usage: {
        prompt_tokens: 50,
        completion_tokens: 45,
        total_tokens: 95
      }
    },
    {
      id: 'chatcmpl-mock-2',
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: 'gpt-4o-mini',
      choices: [{
        index: 0,
        message: {
          role: 'assistant',
          content: "Perfect. I can assemble a team of specialists for this project. I'll match profiles based on skills, availability, and past performance to ensure successful delivery."
        },
        finish_reason: 'stop'
      }],
      usage: {
        prompt_tokens: 50,
        completion_tokens: 40,
        total_tokens: 90
      }
    },
    {
      id: 'chatcmpl-mock-3',
      object: 'chat.completion',
      created: Math.floor(Date.now() / 1000),
      model: 'gpt-4o-mini',
      choices: [{
        index: 0,
        message: {
          role: 'assistant',
          content: "Understood. I'll create a recruitment plan with clear timelines, deliverables, and quality checkpoints. The team will be onboarded with proper documentation and communication channels."
        },
        finish_reason: 'stop'
      }],
      usage: {
        prompt_tokens: 50,
        completion_tokens: 42,
        total_tokens: 92
      }
    }
  ];

  // Sélectionner une réponse basée sur le contenu du message
  const prompt = userMessage.toLowerCase();
  let response = mockResponses[0];

  if (prompt.includes('sales') || prompt.includes('vente') || prompt.includes('revenue')) {
    response.choices[0].message.content = "I'll identify 2-3 sales specialists with enterprise experience. They'll be briefed on your product, target accounts, and sales process for immediate impact.";
  } else if (prompt.includes('support') || prompt.includes('client') || prompt.includes('help')) {
    response.choices[0].message.content = "I'll match your support needs with bilingual specialists. They'll be trained on your product, prepared with FAQs, and ready for shift coverage.";
  } else if (prompt.includes('content') || prompt.includes('campaign') || prompt.includes('marketing')) {
    response.choices[0].message.content = "I'll assemble a creative team with the right skills for your campaign. This includes copywriters, designers, and strategists who understand your brand.";
  } else if (prompt.includes('research') || prompt.includes('data') || prompt.includes('analysis')) {
    response.choices[0].message.content = "I'll source researchers and analysts with experience in your industry. They'll provide actionable insights and structured reports for your project.";
  }

  return response;
};

// Route principale - génère des réponses simulées
app.post('/api/chat/completions', validateChatRequest, (req, res) => {
  try {
    const userMessage = req.body.messages[req.body.messages.length - 1]?.content || '';
    const mockResponse = generateMockResponse(userMessage);

    // Simuler un délai réseau
    setTimeout(() => {
      res.json(mockResponse);
    }, 500);
  } catch (error) {
    console.error('Server error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: error.message
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development',
    mode: 'mock-responses'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handler sécurisé
app.use((err, req, res, next) => {
  console.error('Unhandled error:', {
    message: err.message,
    stack: err.stack,
    path: req.path,
    method: req.method,
    ip: req.ip
  });

  // Messages d'erreur sécurisés
  const errorMessages = {
    'CORS not allowed': 'Accès non autorisé',
    'Too many requests': 'Trop de requêtes, veuillez réessayer plus tard',
    'Invalid characters in message content': 'Caractères invalides dans le contenu du message',
    'Potentially dangerous content detected': 'Contenu potentiellement dangereux détecté'
  };

  const safeMessage = errorMessages[err.message] || 'Une erreur est survenue';

  res.status(err.status || 500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : safeMessage,
    requestId: Date.now().toString(36) + Math.random().toString(36).substr(2)
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Mock response server running on port ${PORT}`);
  console.log(`Mode: Mock responses only (no OpenAI API calls)`);
});