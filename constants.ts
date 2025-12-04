import { Category, Tool } from './types';

export const TOOLS: Tool[] = [
  // 3D Generators
  {
    id: '3d-1',
    name: 'Spline AI',
    description: 'Generates 3D objects, animations, and textures using text prompts directly in the browser.',
    category: Category.THREE_D,
    url: 'https://spline.design/ai',
    imageUrl: 'https://picsum.photos/400/250?random=1',
    tags: ['Web-based', 'Textures', 'Modeling']
  },
  {
    id: '3d-2',
    name: 'Meshy',
    description: 'Fast 3D mesh generation from text or images. ideal for game assets.',
    category: Category.THREE_D,
    url: 'https://www.meshy.ai/',
    imageUrl: 'https://picsum.photos/400/250?random=2',
    tags: ['Game Assets', 'Fast', 'Text-to-3D']
  },
  {
    id: '3d-3',
    name: 'Luma AI',
    description: 'Create cinematic 3D assets and environments with high realism using NeRF technology.',
    category: Category.THREE_D,
    url: 'https://lumalabs.ai/',
    imageUrl: 'https://picsum.photos/400/250?random=3',
    tags: ['NeRF', 'Photorealism', 'Cinematic']
  },
  {
    id: '3d-4',
    name: 'Hunyuan 3D',
    description: 'Tencent’s comprehensive 3D generation model supporting text-to-3D and image-to-3D.',
    category: Category.THREE_D,
    url: 'https://3d.hunyuan.tencent.com/',
    imageUrl: 'https://picsum.photos/400/250?random=13',
    tags: ['Tencent', 'Research', 'Text-to-3D']
  },
  {
    id: '3d-5',
    name: 'Rodin (Hyper3D)',
    description: 'Hyper3D’s Rodin model generates high-fidelity 3D digital avatars and assets.',
    category: Category.THREE_D,
    url: 'https://hyper3d.ai/',
    imageUrl: 'https://picsum.photos/400/250?random=14',
    tags: ['Avatars', 'High Fidelity', 'Deemos']
  },

  // Image Generators
  {
    id: 'img-1',
    name: 'Midjourney',
    description: 'Known for artistic style and high-resolution image synthesis via Discord.',
    category: Category.IMAGE,
    url: 'https://www.midjourney.com/',
    imageUrl: 'https://picsum.photos/400/250?random=4',
    tags: ['Artistic', 'High Quality', 'Discord']
  },
  {
    id: 'img-2',
    name: 'DALL-E 3',
    description: 'OpenAI\'s advanced image model that adheres closely to complex prompt instructions.',
    category: Category.IMAGE,
    url: 'https://openai.com/dall-e-3',
    imageUrl: 'https://picsum.photos/400/250?random=5',
    tags: ['Prompt Adherence', 'Integration', 'Easy']
  },
  {
    id: 'img-3',
    name: 'Leonardo.ai',
    description: 'A comprehensive suite for creating game assets and artistic images with fine-tuned models.',
    category: Category.IMAGE,
    url: 'https://leonardo.ai/',
    imageUrl: 'https://picsum.photos/400/250?random=6',
    tags: ['Game Assets', 'Fine-tuning', 'Canvas']
  },
  {
    id: 'img-4',
    name: 'Ideogram',
    description: 'Specializes in integrating coherent text into generated images with high stylistic variety.',
    category: Category.IMAGE,
    url: 'https://ideogram.ai/',
    imageUrl: 'https://picsum.photos/400/250?random=15',
    tags: ['Typography', 'Text Rendering', 'Design']
  },
  {
    id: 'img-5',
    name: 'Freepik',
    description: 'High-quality AI image generation tailored for stock photos, vectors, and design resources.',
    category: Category.IMAGE,
    url: 'https://www.freepik.com/ai/image-generator',
    imageUrl: 'https://picsum.photos/400/250?random=16',
    tags: ['Stock', 'Vectors', 'Design']
  },
  {
    id: 'img-6',
    name: 'Adobe Firefly',
    description: 'Generative AI specifically designed for creators, safe for commercial use and integrated into Adobe apps.',
    category: Category.IMAGE,
    url: 'https://firefly.adobe.com/',
    imageUrl: 'https://picsum.photos/400/250?random=19',
    tags: ['Commercial', 'Adobe', 'Creative Cloud']
  },

  // Video Generators
  {
    id: 'vid-1',
    name: 'Runway Gen-2',
    description: 'A leading multimodal AI system that can generate novel videos with text, images, or video clips.',
    category: Category.VIDEO,
    url: 'https://runwayml.com/',
    imageUrl: 'https://picsum.photos/400/250?random=7',
    tags: ['Professional', 'Text-to-Video', 'Editing']
  },
  {
    id: 'vid-2',
    name: 'Pika',
    description: 'An idea-to-video platform that brings your creativity to motion with simple commands.',
    category: Category.VIDEO,
    url: 'https://pika.art/',
    imageUrl: 'https://picsum.photos/400/250?random=8',
    tags: ['Animation', 'Social Media', 'Easy']
  },
  {
    id: 'vid-3',
    name: 'Veo',
    description: 'Google\'s high-definition video generation model capable of 1080p output.',
    category: Category.VIDEO,
    url: 'https://deepmind.google/technologies/veo/',
    imageUrl: 'https://picsum.photos/400/250?random=9',
    tags: ['High Def', 'Google', 'Cinematic']
  },
  {
    id: 'vid-4',
    name: 'Kling AI',
    description: 'A next-generation AI video generator capable of producing realistic motion and high-fidelity scenes.',
    category: Category.VIDEO,
    url: 'https://klingai.com/',
    imageUrl: 'https://picsum.photos/400/250?random=17',
    tags: ['Realistic', 'Motion', 'Cinematic']
  },
  {
    id: 'vid-5',
    name: 'Freepik',
    description: 'Turn ideas into engaging videos quickly with Freepik’s AI video generation tools.',
    category: Category.VIDEO,
    url: 'https://www.freepik.com/ai/video-generator',
    imageUrl: 'https://picsum.photos/400/250?random=18',
    tags: ['Design', 'Marketing', 'Fast']
  },
  {
    id: 'vid-6',
    name: 'Hailuo AI',
    description: 'MiniMax’s video generation model known for high prompt adherence and impressive motion quality.',
    category: Category.VIDEO,
    url: 'https://hailuoai.com/',
    imageUrl: 'https://picsum.photos/400/250?random=20',
    tags: ['MiniMax', 'High Quality', 'Video']
  },
  {
    id: 'vid-7',
    name: 'Domo AI',
    description: 'Transform existing videos into various styles like anime or illustration with consistent character consistency.',
    category: Category.VIDEO,
    url: 'https://domoai.app/',
    imageUrl: 'https://picsum.photos/400/250?random=21',
    tags: ['Style Transfer', 'Animation', 'Video-to-Video']
  },
  {
    id: 'vid-8',
    name: 'Grok Imagine',
    description: 'Experience real-time image and video generation integrated directly into the X platform via Grok.',
    category: Category.VIDEO,
    url: 'https://x.com/i/grok',
    imageUrl: 'https://picsum.photos/400/250?random=22',
    tags: ['X', 'Grok', 'Real-time']
  },

  // Sound Generators
  {
    id: 'snd-1',
    name: 'ElevenLabs',
    description: 'The most realistic AI text-to-speech and voice cloning software.',
    category: Category.SOUND,
    url: 'https://elevenlabs.io/',
    imageUrl: 'https://picsum.photos/400/250?random=30',
    tags: ['TTS', 'Voice Cloning', 'Audio']
  },
  {
    id: 'snd-2',
    name: 'Suno',
    description: 'Create full songs with vocals and lyrics just by describing them.',
    category: Category.SOUND,
    url: 'https://suno.com/',
    imageUrl: 'https://picsum.photos/400/250?random=31',
    tags: ['Music', 'Songs', 'Vocals']
  },
  {
    id: 'snd-3',
    name: 'Udio',
    description: 'Generates high-fidelity music tracks with intricate melodies and vocals.',
    category: Category.SOUND,
    url: 'https://www.udio.com/',
    imageUrl: 'https://picsum.photos/400/250?random=32',
    tags: ['Music Production', 'High Fidelity', 'Beta']
  },

  // A.I. Assistants
  {
    id: 'ai-1',
    name: 'Gemini',
    description: 'Google’s most capable AI model, built to be multimodal from the ground up.',
    category: Category.AI,
    url: 'https://gemini.google.com/',
    imageUrl: 'https://picsum.photos/400/250?random=10',
    tags: ['Multimodal', 'Reasoning', 'Google']
  },
  {
    id: 'ai-2',
    name: 'ChatGPT',
    description: 'The industry-standard conversational AI by OpenAI, excellent for writing and coding.',
    category: Category.AI,
    url: 'https://chat.openai.com/',
    imageUrl: 'https://picsum.photos/400/250?random=11',
    tags: ['Conversation', 'Coding', 'Popular']
  },
  {
    id: 'ai-3',
    name: 'Claude 3',
    description: 'Anthropic’s AI assistant known for large context windows and nuanced writing.',
    category: Category.AI,
    url: 'https://www.anthropic.com/claude',
    imageUrl: 'https://picsum.photos/400/250?random=12',
    tags: ['Writing', 'Context', 'Safe']
  },
  {
    id: 'ai-4',
    name: 'Deepseek',
    description: 'An advanced open-source mixture-of-experts model excelling in coding and mathematical reasoning.',
    category: Category.AI,
    url: 'https://chat.deepseek.com/',
    imageUrl: 'https://picsum.photos/400/250?random=23',
    tags: ['Open Source', 'Coding', 'Reasoning']
  }
];
