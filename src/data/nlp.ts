export interface Concept {
  name: string;
  definition: string;
  purpose: string;
  working: string;
  example: string;
  advantages: string[];
  limitations: string[];
  applications: string[];
}

export interface Module {
  title: string;
  accent: 'yellow' | 'red' | 'blue';
  concepts: Concept[];
}

export const modules: Module[] = [
  {
    title: 'Text Preprocessing',
    accent: 'yellow',
    concepts: [
      {
        name: 'Sentence Segmentation',
        definition: 'Splitting a body of text into its constituent sentences using punctuation and structural cues.',
        purpose: 'To break large documents into manageable units of meaning for downstream processing.',
        working: 'Detects sentence boundaries using rules (., !, ?) and ML models that handle abbreviations and edge cases.',
        example: '"Hello world. How are you?" → ["Hello world.", "How are you?"]',
        advantages: ['Enables sentence-level analysis', 'Improves accuracy of downstream tasks', 'Handles multilingual boundaries'],
        limitations: ['Struggles with ambiguous punctuation', 'Abbreviations cause false breaks', 'Requires language-specific rules'],
        applications: ['Document summarization', 'Sentiment analysis', 'Machine translation'],
      },
      {
        name: 'Tokenization',
        definition: 'Splitting text into individual tokens — words, subwords, or punctuation.',
        purpose: 'Convert raw text into the atomic units that NLP models process.',
        working: 'Applies rules or learned subword algorithms (BPE, WordPiece) to segment text into tokens.',
        example: '"I love NLP!" → ["I", "love", "NLP", "!"]',
        advantages: ['Foundation of all NLP', 'Supports subword tokenization', 'Language-agnostic with right rules'],
        limitations: ['Ambiguity in compound words', 'Different tools produce different tokens', 'Hard for agglutinative languages'],
        applications: ['Text preprocessing', 'Language models', 'Search indexing'],
      },
      {
        name: 'Case Normalization',
        definition: 'Converting all text to a consistent case, typically lowercase.',
        purpose: 'Reduce vocabulary size and treat "Apple" and "apple" as the same token.',
        working: 'Applies .lower() or .upper() transformations across the text corpus.',
        example: '"The Quick Brown Fox" → "the quick brown fox"',
        advantages: ['Reduces vocabulary size', 'Improves model generalization', 'Simple and fast'],
        limitations: ['Loses semantic meaning of proper nouns', '"US" vs "us" conflation', 'Not suitable for NER tasks'],
        applications: ['Text classification', 'Search engines', 'Topic modeling'],
      },
      {
        name: 'Stop-word Removal',
        definition: 'Removing common words that carry little semantic weight (the, is, a, an).',
        purpose: 'Focus analysis on meaningful words and reduce noise in the data.',
        working: 'Filters tokens against a predefined stop-word list for the language.',
        example: '"the cat is on the mat" → ["cat", "mat"]',
        advantages: ['Reduces dimensionality', 'Improves search relevance', 'Speeds up processing'],
        limitations: ['May remove context', 'Changes sentence meaning', 'Not ideal for translation'],
        applications: ['Search engines', 'Topic modeling', 'Text classification'],
      },
      {
        name: 'Stemming',
        definition: 'Reducing words to their root stem by chopping affixes using heuristic rules.',
        purpose: 'Normalize words so variations map to a common root.',
        working: 'Applies fixed rules (e.g., Porter stemmer) to strip suffixes like -ing, -ed, -s.',
        example: '"running" → "run", "happily" → "happi"',
        advantages: ['Fast and simple', 'Reduces vocabulary', 'Good for information retrieval'],
        limitations: ['Produces non-words', 'Over-stemming errors', 'Language-specific'],
        applications: ['Search engines', 'Document clustering', 'IR systems'],
      },
      {
        name: 'Lemmatization',
        definition: 'Reducing words to their dictionary form (lemma) using vocabulary and morphological analysis.',
        purpose: 'Properly normalize words to meaningful base forms.',
        working: 'Uses POS tagging and dictionary lookup to find the canonical form.',
        example: '"better" → "good", "running" → "run"',
        advantages: ['Produces real words', 'More accurate than stemming', 'Preserves meaning'],
        limitations: ['Computationally expensive', 'Requires POS data', 'Slower than stemming'],
        applications: ['Chatbots', 'Question answering', 'Sentiment analysis'],
      },
      {
        name: 'Noise Removal',
        definition: 'Removing non-text characters — HTML tags, special symbols, numbers, URLs.',
        purpose: 'Clean text so only meaningful linguistic content remains.',
        working: 'Applies regex patterns to strip unwanted characters and markup.',
        example: '"<p>Visit https://x.com!</p>" → "Visit"',
        advantages: ['Improves data quality', 'Reduces vocabulary noise', 'Essential for web scraping'],
        limitations: ['May remove useful info', 'Regex can be fragile', 'Domain-specific patterns needed'],
        applications: ['Web scraping', 'Social media analysis', 'Document processing'],
      },
      {
        name: 'Text Cleaning',
        definition: 'A combined pipeline of normalization, noise removal, and formatting corrections.',
        purpose: 'Produce a clean, consistent text corpus ready for feature extraction.',
        working: 'Orchestrates multiple preprocessing steps in sequence.',
        example: '"Hello!!! Visit https://x.com :)" → "hello visit"',
        advantages: ['Holistic cleaning', 'Consistent output', 'Customizable pipeline'],
        limitations: ['Order of operations matters', 'Risk of over-cleaning', 'Needs domain tuning'],
        applications: ['Data preparation', 'Model training', 'Corpus building'],
      },
    ],
  },
  {
    title: 'Feature Engineering',
    accent: 'red',
    concepts: [
      {
        name: 'Bag of Words',
        definition: 'A representation that converts text into word counts, ignoring grammar and order.',
        purpose: 'Transform text into fixed-length numeric vectors for ML models.',
        working: 'Builds a vocabulary of all unique words, then counts occurrences per document.',
        example: '"I love NLP. I love coding." → {I:2, love:2, NLP:1, coding:1}',
        advantages: ['Simple to implement', 'Works with any classifier', 'Interpretable'],
        limitations: ['Loses word order', 'Sparse vectors', 'No semantic meaning'],
        applications: ['Text classification', 'Spam detection', 'Sentiment analysis'],
      },
      {
        name: 'N-Grams',
        definition: 'Contiguous sequences of N tokens from a text, capturing local word order.',
        purpose: 'Preserve some context that Bag of Words loses.',
        working: 'Generates all N-length token sequences and counts their frequencies.',
        example: '"I love NLP" bigrams → ["I love", "love NLP"]',
        advantages: ['Captures local context', 'Better than unigrams', 'Flexible N choice'],
        limitations: ['Increased dimensionality', 'Sparse for large N', 'Still no deep semantics'],
        applications: ['Language modeling', 'Autocomplete', 'Text classification'],
      },
      {
        name: 'TF (Term Frequency)',
        definition: 'The count of a term in a document, normalized by document length.',
        purpose: 'Measure how frequently a word appears in a document.',
        working: 'TF(t) = (count of t in doc) / (total words in doc).',
        example: 'In "the cat sat", TF(cat) = 1/3',
        advantages: ['Simple to compute', 'Intuitive', 'Foundation of TF-IDF'],
        limitations: ['Common words dominate', 'No corpus-level weighting', 'No discrimination'],
        applications: ['Document ranking', 'Keyword extraction', 'TF-IDF base'],
      },
      {
        name: 'IDF (Inverse Document Frequency)',
        definition: 'A weight that down-weights common words and up-weights rare ones across a corpus.',
        purpose: 'Highlight words that are distinctive to specific documents.',
        working: 'IDF(t) = log(total docs / docs containing t).',
        example: '"the" has low IDF; "quantum" has high IDF.',
        advantages: ['Reduces common-word bias', 'Improves search relevance', 'Corpus-aware'],
        limitations: ['Sensitive to corpus size', 'Ignores semantics', 'Needs full corpus'],
        applications: ['Search engines', 'Keyword extraction', 'Document similarity'],
      },
      {
        name: 'TF-IDF',
        definition: 'Term Frequency × Inverse Document Frequency — a balanced word importance score.',
        purpose: 'Rank words by how informative they are within a document relative to the corpus.',
        working: 'TF-IDF(t,d) = TF(t,d) × IDF(t).',
        example: 'A rare technical term scores high; "the" scores near zero.',
        advantages: ['Balances frequency and rarity', 'Effective for IR', 'Interpretable scores'],
        limitations: ['Still bag-of-words', 'No word order or semantics', 'Sparse vectors'],
        applications: ['Search ranking', 'Document classification', 'Keyword extraction'],
      },
    ],
  },
  {
    title: 'Language Representation',
    accent: 'blue',
    concepts: [
      {
        name: 'One-Hot Encoding',
        definition: 'Representing each word as a vector with a 1 at its index and 0 elsewhere.',
        purpose: 'Convert categorical words into numeric vectors for ML.',
        working: 'Assigns each word a unique index; vector dimension = vocabulary size.',
        example: 'vocab [cat,dog,bird] → cat=[1,0,0], dog=[0,1,0]',
        advantages: ['Simple', 'No assumptions', 'Deterministic'],
        limitations: ['No semantic similarity', 'Huge sparse vectors', 'No context'],
        applications: ['Simple classifiers', 'Baseline models', 'Categorical features'],
      },
      {
        name: 'Word Embeddings',
        definition: 'Dense vector representations of words capturing semantic relationships.',
        purpose: 'Represent words in a continuous space where similar words are close together.',
        working: 'Learned via neural networks that predict words from context (or vice versa).',
        example: 'king - man + woman ≈ queen (vector arithmetic)',
        advantages: ['Captures semantics', 'Dense and compact', 'Enables analogy tasks'],
        limitations: ['Static (one vector per word)', 'Needs large corpus', 'OOV problem'],
        applications: ['NLP models', 'Similarity search', 'Translation'],
      },
      {
        name: 'Word2Vec',
        definition: 'A neural technique producing word embeddings via CBOW or Skip-gram architectures.',
        purpose: 'Learn dense vectors that encode semantic and syntactic relationships.',
        working: 'Trains a shallow NN to predict context (Skip-gram) or center word (CBOW).',
        example: 'vec("Paris") - vec("France") + vec("Italy") ≈ vec("Rome")',
        advantages: ['Efficient training', 'Captures analogies', 'Widely supported'],
        limitations: ['Static embeddings', 'Cannot handle OOV', 'No polysemy'],
        applications: ['Similarity tasks', 'Recommendation', 'Clustering'],
      },
      {
        name: 'FastText',
        definition: 'An extension of Word2Vec that represents words as bags of character n-grams.',
        purpose: 'Handle OOV words and capture subword morphology.',
        working: 'Sums embeddings of character n-grams to form a word vector.',
        example: '"where" = sum of n-grams: <wh, whe, her, ere, re>',
        advantages: ['Handles OOV words', 'Captures morphology', 'Better for rare words'],
        limitations: ['Slower training', 'Larger model size', 'More memory'],
        applications: ['Morphologically rich languages', 'Rare word handling', 'Text classification'],
      },
      {
        name: 'Contextual Embeddings',
        definition: 'Word vectors that change based on surrounding context (e.g., BERT, ELMo).',
        purpose: 'Resolve polysemy — the same word gets different vectors in different sentences.',
        working: 'Uses attention-based models to encode context into each word representation.',
        example: '"bank" in "river bank" vs "bank account" → different vectors.',
        advantages: ['Handles polysemy', 'State-of-the-art results', 'Rich contextual info'],
        limitations: ['Computationally heavy', 'Large model size', 'Harder to deploy'],
        applications: ['Question answering', 'NER', 'Sentiment analysis'],
      },
    ],
  },
  {
    title: 'Language Models',
    accent: 'yellow',
    concepts: [
      {
        name: 'Statistical Language Models',
        definition: 'Probability distributions over word sequences built from counts (n-gram models).',
        purpose: 'Predict the likelihood of a sequence of words using statistical rules.',
        working: 'Estimates P(word | previous N words) using corpus counts with smoothing.',
        example: 'P(the | quick brown) from bigram counts.',
        advantages: ['Simple and fast', 'Interpretable', 'Low compute'],
        limitations: ['Limited context window', 'Sparsity for large N', 'No deep semantics'],
        applications: ['Autocomplete', 'Spell checking', 'Speech recognition'],
      },
      {
        name: 'Neural Language Models',
        definition: 'Neural networks that learn word sequence probabilities via dense representations.',
        purpose: 'Capture longer-range dependencies than statistical models.',
        working: 'Uses RNNs, LSTMs, or feedforward nets to predict the next word from embeddings.',
        example: 'LSTM predicting the next word in a sentence.',
        advantages: ['Handles longer context', 'Dense representations', 'Better generalization'],
        limitations: ['Slower than n-grams', 'Needs more data', 'Harder to interpret'],
        applications: ['Text generation', 'Machine translation', 'Speech recognition'],
      },
      {
        name: 'Transformer Models',
        definition: 'Attention-based models that process all tokens in parallel using self-attention.',
        purpose: 'Model long-range dependencies efficiently without recurrence.',
        working: 'Computes attention scores between all token pairs; stacks multi-head attention layers.',
        example: 'BERT, GPT, T5 — all transformer-based.',
        advantages: ['Parallelizable', 'Captures global context', 'State-of-the-art'],
        limitations: ['High compute cost', 'Large memory footprint', 'Needs huge data'],
        applications: ['ChatGPT', 'Translation', 'Summarization', 'Code generation'],
      },
    ],
  },
];

export interface Comparison {
  title: string;
  left: { name: string; working: string; advantages: string[]; limitations: string[]; speed: number; accuracy: number; useCases: string[] };
  right: { name: string; working: string; advantages: string[]; limitations: string[]; speed: number; accuracy: number; useCases: string[] };
}

export const comparisons: Comparison[] = [
  {
    title: 'Stemming vs Lemmatization',
    left: {
      name: 'Stemming',
      working: 'Chops affixes using fixed heuristic rules (Porter, Snowball).',
      advantages: ['Very fast', 'Simple to implement', 'Low compute'],
      limitations: ['Produces non-words', 'Over-stemming', 'No POS awareness'],
      speed: 95,
      accuracy: 60,
      useCases: ['Search engines', 'IR systems', 'Quick normalization'],
    },
    right: {
      name: 'Lemmatization',
      working: 'Uses dictionary + morphological analysis to find the canonical form.',
      advantages: ['Produces real words', 'POS-aware', 'More accurate'],
      limitations: ['Slower', 'Needs lexicon', 'Higher compute'],
      speed: 50,
      accuracy: 90,
      useCases: ['Chatbots', 'QA systems', 'Semantic search'],
    },
  },
  {
    title: 'TF vs TF-IDF',
    left: {
      name: 'TF',
      working: 'Counts term frequency within a single document.',
      advantages: ['Simple', 'Fast', 'Document-local'],
      limitations: ['Common words dominate', 'No corpus awareness', 'Poor discrimination'],
      speed: 95,
      accuracy: 50,
      useCases: ['Keyword counting', 'Basic frequency analysis'],
    },
    right: {
      name: 'TF-IDF',
      working: 'Multiplies TF by IDF to weight rare, informative terms.',
      advantages: ['Corpus-aware', 'Better ranking', 'Down-weights common words'],
      limitations: ['Still bag-of-words', 'No semantics', 'Sparse'],
      speed: 80,
      accuracy: 85,
      useCases: ['Search ranking', 'Document classification', 'Keyword extraction'],
    },
  },
  {
    title: 'One-Hot vs Word Embeddings',
    left: {
      name: 'One-Hot Encoding',
      working: 'Each word → a unique binary vector of vocab size.',
      advantages: ['Simple', 'Deterministic', 'No training needed'],
      limitations: ['No semantics', 'Huge sparse vectors', 'No similarity'],
      speed: 100,
      accuracy: 30,
      useCases: ['Baseline models', 'Categorical features'],
    },
    right: {
      name: 'Word Embeddings',
      working: 'Dense learned vectors capturing semantic relationships.',
      advantages: ['Semantic similarity', 'Compact', 'Enables analogies'],
      limitations: ['Needs training', 'Static vectors', 'OOV problem'],
      speed: 70,
      accuracy: 90,
      useCases: ['NLP models', 'Similarity search', 'Clustering'],
    },
  },
  {
    title: 'Word2Vec vs FastText',
    left: {
      name: 'Word2Vec',
      working: 'Learns word vectors via CBOW or Skip-gram on whole words.',
      advantages: ['Fast training', 'Compact model', 'Strong analogies'],
      limitations: ['No OOV handling', 'No subword info', 'Static'],
      speed: 85,
      accuracy: 80,
      useCases: ['Similarity tasks', 'Recommendation', 'Clustering'],
    },
    right: {
      name: 'FastText',
      working: 'Represents words as bags of character n-grams, summed into vectors.',
      advantages: ['Handles OOV', 'Captures morphology', 'Better for rare words'],
      limitations: ['Larger models', 'Slower training', 'More memory'],
      speed: 65,
      accuracy: 88,
      useCases: ['Morphologically rich languages', 'Rare words', 'Text classification'],
    },
  },
  {
    title: 'Statistical LM vs Neural LM',
    left: {
      name: 'Statistical LM',
      working: 'Estimates n-gram probabilities from corpus counts with smoothing.',
      advantages: ['Fast', 'Interpretable', 'Low compute'],
      limitations: ['Short context', 'Sparsity', 'No deep semantics'],
      speed: 95,
      accuracy: 55,
      useCases: ['Autocomplete', 'Spell check', 'Speech recognition'],
    },
    right: {
      name: 'Neural LM',
      working: 'Neural networks (RNN/LSTM/Transformer) predict next word from embeddings.',
      advantages: ['Longer context', 'Dense reps', 'Better generalization'],
      limitations: ['High compute', 'Needs big data', 'Harder to interpret'],
      speed: 50,
      accuracy: 92,
      useCases: ['Text generation', 'Translation', 'Chatbots'],
    },
  },
];

export interface PipelineStep {
  label: string;
  accent: 'yellow' | 'red' | 'blue';
}

export const pipelines = [
  {
    title: 'Text Preprocessing',
    accent: 'yellow' as const,
    steps: [
      { label: 'Raw Text', accent: 'yellow' as const },
      { label: 'Sentence Segmentation', accent: 'yellow' as const },
      { label: 'Tokenization', accent: 'yellow' as const },
      { label: 'Case Normalization', accent: 'yellow' as const },
      { label: 'Stop-word Removal', accent: 'yellow' as const },
      { label: 'Stemming', accent: 'yellow' as const },
      { label: 'Lemmatization', accent: 'yellow' as const },
      { label: 'Noise Removal', accent: 'yellow' as const },
      { label: 'Text Cleaning', accent: 'yellow' as const },
      { label: 'Processed Text', accent: 'yellow' as const },
    ],
  },
  {
    title: 'Feature Engineering',
    accent: 'red' as const,
    steps: [
      { label: 'Processed Text', accent: 'red' as const },
      { label: 'Bag of Words', accent: 'red' as const },
      { label: 'N-Grams', accent: 'red' as const },
      { label: 'TF', accent: 'red' as const },
      { label: 'IDF', accent: 'red' as const },
      { label: 'TF-IDF', accent: 'red' as const },
    ],
  },
  {
    title: 'Language Representation',
    accent: 'blue' as const,
    steps: [
      { label: 'Word', accent: 'blue' as const },
      { label: 'One-Hot Encoding', accent: 'blue' as const },
      { label: 'Word Embeddings', accent: 'blue' as const },
      { label: 'Word2Vec', accent: 'blue' as const },
      { label: 'FastText', accent: 'blue' as const },
      { label: 'Contextual Embeddings', accent: 'blue' as const },
      { label: 'Transformer Models', accent: 'blue' as const },
    ],
  },
];

export interface Application {
  name: string;
  icon: string;
  overview: string;
  concepts: string[];
  benefits: string[];
  example: string;
}

export const applications: Application[] = [
  {
    name: 'Healthcare',
    icon: 'HeartPulse',
    overview: 'NLP powers clinical decision support, medical record analysis, and patient interaction systems.',
    concepts: ['Named Entity Recognition', 'Contextual Embeddings', 'Text Classification'],
    benefits: ['Faster diagnosis', 'Automated clinical notes', 'Drug interaction detection'],
    example: 'IBM Watson Health extracts diagnoses and treatments from unstructured EHRs.',
  },
  {
    name: 'Education',
    icon: 'GraduationCap',
    overview: 'Automated grading, personalized learning, and intelligent tutoring systems.',
    concepts: ['Sentiment Analysis', 'Question Answering', 'Language Models'],
    benefits: ['Personalized feedback', 'Automated essay scoring', 'Adaptive learning'],
    example: 'Grammarly and Gradescope use NLP to assess writing quality.',
  },
  {
    name: 'Search Engines',
    icon: 'Search',
    overview: 'Query understanding, ranking, and semantic search power modern search.',
    concepts: ['TF-IDF', 'Word Embeddings', 'Ranking Models'],
    benefits: ['Relevant results', 'Query expansion', 'Semantic matching'],
    example: 'Google uses BERT to understand query intent and context.',
  },
  {
    name: 'Chatbots',
    icon: 'MessageSquare',
    overview: 'Conversational agents handle customer service, FAQs, and task automation.',
    concepts: ['Intent Detection', 'Transformers', 'Dialogue Management'],
    benefits: ['24/7 availability', 'Scalable support', 'Cost reduction'],
    example: 'ChatGPT and Dialogflow power enterprise customer support.',
  },
  {
    name: 'Machine Translation',
    icon: 'Languages',
    overview: 'Translating text between languages using neural sequence-to-sequence models.',
    concepts: ['Transformer Models', 'Attention', 'Tokenization'],
    benefits: ['Breaks language barriers', 'Real-time translation', 'Global reach'],
    example: 'Google Translate handles 100+ languages with neural MT.',
  },
  {
    name: 'Speech Recognition',
    icon: 'Mic',
    overview: 'Converting spoken language to text for voice assistants and transcription.',
    concepts: ['Acoustic Modeling', 'Language Models', 'Tokenization'],
    benefits: ['Hands-free interaction', 'Accessibility', 'Automated transcription'],
    example: 'Siri, Alexa, and Whisper transcribe speech to text.',
  },
  {
    name: 'Sentiment Analysis',
    icon: 'Smile',
    overview: 'Detecting emotion and opinion polarity in text for brand and product insights.',
    concepts: ['Text Classification', 'Word Embeddings', 'TF-IDF'],
    benefits: ['Brand monitoring', 'Customer insight', 'Market research'],
    example: 'Brands track Twitter sentiment to gauge product reception.',
  },
  {
    name: 'Spam Detection',
    icon: 'ShieldAlert',
    overview: 'Classifying messages as spam or ham to protect users from unwanted content.',
    concepts: ['TF-IDF', 'Naive Bayes', 'Text Classification'],
    benefits: ['Inbox protection', 'Fraud prevention', 'User safety'],
    example: 'Gmail filters 99.9% of spam using ML + NLP classifiers.',
  },
];

export interface Milestone {
  year: string;
  title: string;
  description: string;
  impact: string;
}

export const timeline: Milestone[] = [
  { year: '1980s', title: 'Statistical NLP', description: 'N-gram models and Hidden Markov Models dominated, using probability to model language.', impact: 'Enabled speech recognition and early machine translation.' },
  { year: '2013', title: 'Word2Vec', description: 'Mikolov et al. introduced efficient word embeddings via CBOW and Skip-gram.', impact: 'Revolutionized semantic representation of words.' },
  { year: '2016', title: 'FastText', description: 'Facebook released FastText, adding subword n-grams to embeddings.', impact: 'Improved handling of rare and OOV words.' },
  { year: '2018', title: 'BERT', description: 'Google introduced Bidirectional Encoder Representations from Transformers.', impact: 'Set new SOTA on 11 NLP tasks; contextual embeddings became standard.' },
  { year: '2020', title: 'GPT-3', description: 'OpenAI released a 175B-parameter autoregressive language model.', impact: 'Demonstrated few-shot learning and generative capabilities.' },
  { year: '2022', title: 'Generative AI', description: 'ChatGPT brought large language models to mainstream users.', impact: 'NLP became a daily tool for millions worldwide.' },
  { year: '2024+', title: 'Multimodal AI', description: 'Models like GPT-4o process text, images, and audio together.', impact: 'Unified understanding across modalities.' },
];

export const sustainabilityGoals = [
  { goal: 'Quality Education', desc: 'NLP-powered tutoring and accessible learning materials.', sdg: 4 },
  { goal: 'Good Health & Well-being', desc: 'Clinical NLP for diagnosis and patient support.', sdg: 3 },
  { goal: 'Reduced Inequalities', desc: 'Translation and accessibility for diverse languages.', sdg: 10 },
  { goal: 'Industry & Innovation', desc: 'NLP driving automation and intelligent systems.', sdg: 9 },
  { goal: 'Partnerships', desc: 'Open-source NLP models enabling global collaboration.', sdg: 17 },
  { goal: 'Digital Inclusion', desc: 'Regional language support and assistive technologies.', sdg: 9 },
];

export const contributors = [
  {
    name: 'Piyush Gharat',
    role: 'Project Lead',
    responsibilities: ['Frontend Development', 'UI/UX Design', 'GitHub Pages Integration', 'Documentation'],
    contribution: 50,
    accent: 'yellow' as const,
    image: '"C:\Users\Admin\Pictures\Screenshots\Screenshot 2026-07-07 004424.png"',
  },
  {
    name: 'Bhavya Patel',
    role: 'Research',
    responsibilities: ['Documentation', 'Comparative Analysis', 'Applications Research', 'Content Verification'],
    contribution: 50,
    accent: 'red' as const,
    image: '"C:\Users\Admin\Pictures\Screenshots\Screenshot 2026-07-07 004424.png"',
  },
];

export interface Reference {
  title: string;
  author: string;
  purpose: string;
  category: 'Books' | 'Research Papers' | 'Official Documentation' | 'Libraries' | 'Tools Used';
}

export const references: Reference[] = [
  { title: 'Speech and Language Processing', author: 'Jurafsky & Martin', purpose: 'Comprehensive NLP textbook covering fundamentals to modern deep learning.', category: 'Books' },
  { title: 'Natural Language Processing with Transformers', author: 'Tunstall, von Werra, Wolf', purpose: 'Practical guide to transformer-based NLP with Hugging Face.', category: 'Books' },
  { title: 'Efficient Estimation of Word Representations in Vector Space', author: 'Mikolov et al., 2013', purpose: 'Foundational Word2Vec paper introducing CBOW and Skip-gram.', category: 'Research Papers' },
  { title: 'BERT: Pre-training of Deep Bidirectional Transformers', author: 'Devlin et al., 2018', purpose: 'Introduced BERT and bidirectional contextual embeddings.', category: 'Research Papers' },
  { title: 'Attention Is All You Need', author: 'Vaswani et al., 2017', purpose: 'The original Transformer architecture paper.', category: 'Research Papers' },
  { title: 'Hugging Face Transformers Docs', author: 'Hugging Face', purpose: 'Official documentation for transformer models and pipelines.', category: 'Official Documentation' },
  { title: 'spaCy Documentation', author: 'Explosion AI', purpose: 'Industrial NLP library docs for preprocessing and pipelines.', category: 'Official Documentation' },
  { title: 'NLTK Documentation', author: 'NLTK Project', purpose: 'Python NLP library for education and research.', category: 'Libraries' },
  { title: 'Gensim', author: 'RaRe Technologies', purpose: 'Topic modeling and word embeddings library.', category: 'Libraries' },
  { title: 'TensorFlow & PyTorch', author: 'Google, Meta', purpose: 'Deep learning frameworks for training NLP models.', category: 'Tools Used' },
  { title: 'Jupyter Notebook', author: 'Project Jupyter', purpose: 'Interactive development environment for NLP experimentation.', category: 'Tools Used' },
  { title: 'GitHub Pages', author: 'GitHub', purpose: 'Static site hosting for the repository.', category: 'Tools Used' },
];

export const nexusQA = [
  {
    q: 'What is TF-IDF?',
    a: 'TF-IDF (Term Frequency–Inverse Document Frequency) measures how important a word is to a document in a corpus. It multiplies Term Frequency (how often the word appears) by Inverse Document Frequency (how rare the word is across all documents). Common words like "the" get low scores; rare informative words get high scores.',
  },
  {
    q: 'Explain Word2Vec.',
    a: 'Word2Vec learns dense vector representations of words using a shallow neural network. Two architectures exist: CBOW (predicts the center word from context) and Skip-gram (predicts context words from a center word). The resulting vectors capture semantic relationships — king - man + woman ≈ queen.',
  },
  {
    q: 'Difference between FastText and Word2Vec.',
    a: 'Word2Vec treats each word as an atomic unit, so it cannot handle out-of-vocabulary words. FastText represents each word as a bag of character n-grams, so it can build vectors for unseen words by summing their subword vectors. This makes FastText better for morphologically rich languages and rare words, at the cost of larger models.',
  },
  {
    q: 'Show NLP Pipeline.',
    a: 'A typical NLP pipeline: Raw Text → Sentence Segmentation → Tokenization → Case Normalization → Stop-word Removal → Stemming/Lemmatization → Noise Removal → Feature Engineering (BoW/TF-IDF/Embeddings) → Modeling (Statistical/Neural/Transformer) → Output (Classification/Generation/etc.).',
  },
  {
    q: 'Explain Transformers.',
    a: 'Transformers process sequences using self-attention — each token attends to all other tokens in parallel, capturing global dependencies without recurrence. Multi-head attention, positional encoding, and feedforward layers are stacked. BERT (encoder-only) and GPT (decoder-only) are transformer variants that dominate modern NLP.',
  },
];
