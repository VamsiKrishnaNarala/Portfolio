export const github = 'https://github.com/VamsiKrishnaNarala'
export const linkedin = 'https://www.linkedin.com/in/vamsi-krishna-620810269/'
export const email = 'vamsikrishnanarala104@gmail.com'

export const jobs = [
  {
    title: 'AI/ML Engineer',
    company: 'Meridian DataLabs',
    dates: 'Oct 2026 – Present',
    details: [
      'I lead development of DYSL-SM, an enterprise AI platform that runs on an isolated network.',
      'I serve language models on GPUs with vLLM and scale Celery workers on Docker Swarm to index documents in parallel.',
      'I work on retrieval quality, prompt budgets, security guardrails, log rotation, and service health checks.',
    ],
  },
  {
    title: 'AI/ML Intern',
    company: 'Meridian DataLabs',
    dates: 'May 2026 – Oct 2026',
    details: [
      'Built FastAPI endpoints that combine dense search and BM25 with a cross-encoder reranker, using Qdrant, PostgreSQL, Redis, and Ollama.',
      'Developed a document pipeline that reads scanned pages, captions images, and keeps tables together when splitting text.',
    ],
  },
  {
    title: 'AI Intern',
    company: 'AnantaNetra Technologies',
    dates: 'Nov 2025 – Jun 2026',
    details: [
      'Built a cybersecurity platform that pairs an LLM chatbot with a URL scanner. Deployed its FastAPI services on AWS.',
    ],
  },
  {
    title: 'Data Science Intern',
    company: 'Celebal Technologies',
    dates: 'May 2025 – Jul 2025',
    details: [
      'Built end-to-end models during an eight-week internship covering exploratory data analysis, machine learning, deep learning, and generative AI.',
    ],
  },
  {
    title: 'AI Intern',
    company: 'Monkify.ai',
    dates: 'Apr 2025 – Jul 2025',
    details: [
      'Developed a recruitment chatbot with Sentence Transformers, logistic regression, and fuzzy matching. Added document retrieval and interview scheduling.',
    ],
  },
  {
    title: 'AI/ML Intern',
    company: 'Tattavit Innovation Technology',
    dates: 'Nov 2023 – Feb 2024',
    details: [
      'Built the train information module for Seva Setu using RapidAPI.',
    ],
  },
]

export const projects = [
  {
    name: 'DYSL-SM',
    category: 'Enterprise AI · Meridian DataLabs',
    art: 'layers',
    color: '#65a7ff',
    summary: 'A document intelligence platform that runs entirely inside an organization’s private network.',
    question: 'How do you search complex documents without sending data to an external service?',
    approach: [
      'The ingestion pipeline reads scanned pages with OCR, captions images, and keeps tables intact when splitting documents into searchable passages.',
      'When a question arrives, keyword and vector searches find candidate passages. A cross-encoder reranks them before the best matches enter the model’s context window.',
      'I use vLLM for GPU inference and run parallel indexing workers on Docker Swarm so the entire workflow can operate offline.',
    ],
    stack: ['RAG', 'vLLM', 'Qdrant', 'Docker Swarm', 'Celery'],
  },
  {
    name: 'CyberGuard-AI',
    category: 'Cybersecurity assistant',
    art: 'orbit',
    color: '#ab95ff',
    summary: 'A conversational security assistant with multiple language models and a local fallback.',
    question: 'What happens when a cloud model is unavailable during a conversation?',
    approach: [
      'A FastAPI service routes security questions between Groq and Gemini. The chatbot can fall back to a model running locally with Ollama.',
      'I deployed the backend on AWS as part of a cybersecurity platform that also includes URL scanning.',
    ],
    stack: ['FastAPI', 'Groq', 'Gemini', 'Ollama', 'AWS'],
  },
  {
    name: 'NetraSecure',
    category: 'URL analysis',
    art: 'radar',
    color: '#51dfd3',
    summary: 'A URL scanner that turns domain and certificate checks into a severity-scored PDF report.',
    question: 'How can someone follow a URL check and review the findings later?',
    approach: [
      'The scanner checks SSL/TLS certificates, domain reputation, blacklist entries, and redirect chains for a submitted URL.',
      'The FastAPI backend streams progress using server-sent events. The final PDF groups the findings by severity for review.',
    ],
    stack: ['FastAPI', 'Server-sent events', 'SSL/TLS'],
  },
  {
    name: 'Document Q&A',
    category: 'Local retrieval',
    art: 'search',
    color: '#81caff',
    summary: 'A chatbot that answers questions about a collection of text documents without external APIs.',
    question: 'Can a local model answer questions using a reader’s own documents?',
    approach: [
      'Sentence Transformers converts passages into vectors that FAISS can search by semantic similarity.',
      'At question time, the chatbot retrieves relevant passages and passes them to Flan-T5 to generate an answer locally.',
    ],
    stack: ['Python', 'FAISS', 'Sentence Transformers', 'Flan-T5'],
  },
  {
    name: 'Multimodal summarizer',
    category: 'Natural language processing',
    art: 'signal',
    color: '#f9ad8a',
    summary: 'A single tool for summarizing text, PDFs, images, and audio with interchangeable language models.',
    question: 'How do you summarize a recording, a scanned page, and a text file in one tool?',
    approach: [
      'The Flask app extracts text according to the input format. Pytesseract reads text in images and SpeechRecognition transcribes audio.',
      'Each input then follows the same summarization process. The model backend can change independently of the file processing code.',
    ],
    stack: ['Transformers', 'Flask', 'Pytesseract', 'SpeechRecognition'],
  },
]

export const skills = [
  ['LLMs & retrieval', 'RAG, hybrid search, cross-encoder reranking, prompt engineering, guardrails, LoRA, QLoRA, Hugging Face, Ollama'],
  ['Models & documents', 'Llama 3, Mistral, Qwen, Flan-T5, BERT, LLaVA, Docling, OCR, table-aware chunking'],
  ['Machine learning', 'PyTorch, TensorFlow, Keras, scikit-learn, LangChain, NLP, computer vision'],
  ['Backend & data', 'Python, Java, C++, SQL, FastAPI, Flask, Celery, PostgreSQL, Redis, Qdrant, FAISS, ChromaDB'],
  ['Infrastructure', 'vLLM, Docker Swarm, Kubernetes, NGINX, Linux, air-gapped deployment, k6, MLflow, Git'],
]
