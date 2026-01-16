import type { Quote } from "@shared/schema";
import type { CategoryId } from "@/constants/theme";

export const quotes: Quote[] = [
  {
    id: "1",
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    category: "motivation",
  },
  {
    id: "2",
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill",
    category: "success",
  },
  {
    id: "3",
    text: "In the middle of difficulty lies opportunity.",
    author: "Albert Einstein",
    category: "wisdom",
  },
  {
    id: "4",
    text: "The best time to plant a tree was 20 years ago. The second best time is now.",
    author: "Chinese Proverb",
    category: "motivation",
  },
  {
    id: "5",
    text: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.",
    author: "Unknown",
    category: "love",
  },
  {
    id: "6",
    text: "The greatest glory in living lies not in never falling, but in rising every time we fall.",
    author: "Nelson Mandela",
    category: "wisdom",
  },
  {
    id: "7",
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
    category: "humor",
  },
  {
    id: "8",
    text: "The only impossible journey is the one you never begin.",
    author: "Tony Robbins",
    category: "motivation",
  },
  {
    id: "9",
    text: "You know you're in love when you can't fall asleep because reality is finally better than your dreams.",
    author: "Dr. Seuss",
    category: "love",
  },
  {
    id: "10",
    text: "The secret of success is to do the common thing uncommonly well.",
    author: "John D. Rockefeller",
    category: "success",
  },
  {
    id: "11",
    text: "The mind is everything. What you think you become.",
    author: "Buddha",
    category: "wisdom",
  },
  {
    id: "12",
    text: "Behind every great man is a woman rolling her eyes.",
    author: "Jim Carrey",
    category: "humor",
  },
  {
    id: "13",
    text: "Your time is limited, don't waste it living someone else's life.",
    author: "Steve Jobs",
    category: "motivation",
  },
  {
    id: "14",
    text: "The best thing to hold onto in life is each other.",
    author: "Audrey Hepburn",
    category: "love",
  },
  {
    id: "15",
    text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau",
    category: "success",
  },
  {
    id: "16",
    text: "The only true wisdom is in knowing you know nothing.",
    author: "Socrates",
    category: "wisdom",
  },
  {
    id: "17",
    text: "I'm not superstitious, but I am a little stitious.",
    author: "Michael Scott",
    category: "humor",
  },
  {
    id: "18",
    text: "It does not matter how slowly you go as long as you do not stop.",
    author: "Confucius",
    category: "motivation",
  },
  {
    id: "19",
    text: "Love all, trust a few, do wrong to none.",
    author: "William Shakespeare",
    category: "love",
  },
  {
    id: "20",
    text: "Don't be afraid to give up the good to go for the great.",
    author: "John D. Rockefeller",
    category: "success",
  },
  {
    id: "21",
    text: "Knowledge speaks, but wisdom listens.",
    author: "Jimi Hendrix",
    category: "wisdom",
  },
  {
    id: "22",
    text: "I used to think I was indecisive, but now I'm not so sure.",
    author: "Unknown",
    category: "humor",
  },
  {
    id: "23",
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
    category: "motivation",
  },
  {
    id: "24",
    text: "Where there is love there is life.",
    author: "Mahatma Gandhi",
    category: "love",
  },
  {
    id: "25",
    text: "The road to success and the road to failure are almost exactly the same.",
    author: "Colin R. Davis",
    category: "success",
  },
  {
    id: "26",
    text: "Turn your wounds into wisdom.",
    author: "Oprah Winfrey",
    category: "wisdom",
  },
  {
    id: "27",
    text: "I'm on a seafood diet. I see food and I eat it.",
    author: "Unknown",
    category: "humor",
  },
  {
    id: "28",
    text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt",
    category: "motivation",
  },
  {
    id: "29",
    text: "To love and be loved is to feel the sun from both sides.",
    author: "David Viscott",
    category: "love",
  },
  {
    id: "30",
    text: "Success is walking from failure to failure with no loss of enthusiasm.",
    author: "Winston Churchill",
    category: "success",
  },
  {
    id: "31",
    text: "The fool doth think he is wise, but the wise man knows himself to be a fool.",
    author: "William Shakespeare",
    category: "wisdom",
  },
  {
    id: "32",
    text: "I told my wife she was drawing her eyebrows too high. She looked surprised.",
    author: "Unknown",
    category: "humor",
  },
  {
    id: "33",
    text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson",
    category: "motivation",
  },
  {
    id: "34",
    text: "The greatest thing you'll ever learn is just to love and be loved in return.",
    author: "Eden Ahbez",
    category: "love",
  },
  {
    id: "35",
    text: "I find that the harder I work, the more luck I seem to have.",
    author: "Thomas Jefferson",
    category: "success",
  },
  {
    id: "36",
    text: "In three words I can sum up everything I've learned about life: it goes on.",
    author: "Robert Frost",
    category: "wisdom",
  },
  {
    id: "37",
    text: "Common sense is like deodorant. The people who need it most never use it.",
    author: "Unknown",
    category: "humor",
  },
  {
    id: "38",
    text: "Everything you've ever wanted is on the other side of fear.",
    author: "George Addair",
    category: "motivation",
  },
  {
    id: "39",
    text: "Being deeply loved by someone gives you strength, while loving someone deeply gives you courage.",
    author: "Lao Tzu",
    category: "love",
  },
  {
    id: "40",
    text: "There are no secrets to success. It is the result of preparation, hard work, and learning from failure.",
    author: "Colin Powell",
    category: "success",
  },
];

export function getQuoteById(id: string): Quote | undefined {
  return quotes.find((q) => q.id === id);
}

export function getQuotesByCategory(category: CategoryId): Quote[] {
  return quotes.filter((q) => q.category === category);
}

export function searchQuotes(query: string): Quote[] {
  const lowerQuery = query.toLowerCase();
  return quotes.filter(
    (q) =>
      q.text.toLowerCase().includes(lowerQuery) ||
      q.author.toLowerCase().includes(lowerQuery)
  );
}

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export function getDailyQuoteId(): string {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  return quotes[dayOfYear % quotes.length].id;
}

export function getQuotesByIds(ids: string[]): Quote[] {
  return quotes.filter((q) => ids.includes(q.id));
}
