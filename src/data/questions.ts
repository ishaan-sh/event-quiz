export type Question = {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  justification: string;
};

export const questions: Question[] = [
  {
    id: 1,
    question: "What percentage of the world's spices does India produce?",
    options: ["25%", "40%", "55%", "70%"],
    correctAnswer: "70%",
    justification: "India produces approximately 70% of the world's spices, making it the undisputed \"spice bowl of the world.\""
  },
  {
    id: 2,
    question: "How many years before the Egyptians built the pyramids did India have urban planning with sophisticated drainage systems?",
    options: ["200 years before", "500 years before", "1,000 years before", "Same time period"],
    correctAnswer: "1,000 years before",
    justification: "The Indus Valley Civilization (around 3300 BCE) had advanced urban planning with covered drains and sewage systems about 1,000 years before the Egyptian pyramids."
  },
  {
    id: 3,
    question: "What was India's share of the world economy in the year 1700 CE?",
    options: ["10%", "15%", "20%", "24%"],
    correctAnswer: "24%",
    justification: "Before colonization, India was an economic powerhouse, accounting for nearly a quarter of global GDP in 1700."
  },
  {
    id: 4,
    question: "How many languages are spoken across India?",
    options: ["150", "350", "550", "Over 780"],
    correctAnswer: "Over 780",
    justification: "India is incredibly linguistically diverse with over 780 languages, making it one of the most multilingual countries in the world."
  },
  {
    id: 5,
    question: "India is the world's largest producer of which item?",
    options: ["Tea", "Bananas", "Milk", "Rice"],
    correctAnswer: "Milk",
    justification: "India produces over 200 million tonnes of milk annually, more than any other country in the world."
  },
  {
    id: 6,
    question: "How old is the game of chess (originally called Chaturanga)?",
    options: ["800 years", "1,200 years", "1,500 years", "2,000 years"],
    correctAnswer: "1,500 years",
    justification: "Chess originated in India around the 6th century CE as Chaturanga, meaning \"four divisions\" of the military."
  },
  {
    id: 7,
    question: "What's the world's oldest continuously inhabited city that's located in India?",
    options: ["Delhi", "Varanasi", "Mumbai", "Kolkata"],
    correctAnswer: "Varanasi",
    justification: "Varanasi has been continuously inhabited for over 3,000 years and is considered one of the world's oldest living cities."
  },
  {
    id: 8,
    question: "How many movies does India produce annually?",
    options: ["500", "1,000", "1,500", "Over 2,000"],
    correctAnswer: "Over 2,000",
    justification: "India produces more than 2,000 films per year across multiple languages, making it the world's largest film industry by volume."
  },
  {
    id: 9,
    question: "India was the only source of diamonds in the world until when?",
    options: ["1200 CE", "1500 CE", "1725 CE", "1850 CE"],
    correctAnswer: "1725 CE",
    justification: "India was the world's sole source of diamonds for thousands of years until Brazilian deposits were discovered in 1725."
  },
  {
    id: 10,
    question: "What surgical procedure was being performed in India around 600 BCE?",
    options: ["Cataract surgery", "Heart transplant", "Brain surgery", "Appendectomy"],
    correctAnswer: "Cataract surgery",
    justification: "Ancient Indian physician Sushruta performed cataract surgery and documented over 300 surgical procedures in the Sushruta Samhita."
  },
  {
    id: 11,
    question: "How many students graduate from Indian universities every year?",
    options: ["2 million", "5 million", "8 million", "Over 12 million"],
    correctAnswer: "Over 12 million",
    justification: "India's higher education system produces over 12 million graduates annually, creating one of the world's largest talent pools."
  },
  {
    id: 12,
    question: "What percentage of the world's vegetarians live in India?",
    options: ["15%", "25%", "35%", "Over 40%"],
    correctAnswer: "Over 40%",
    justification: "More than 40% of the world's vegetarian population lives in India, deeply rooted in cultural and religious traditions."
  },
  {
    id: 13,
    question: "How many years ago was yoga first documented in India?",
    options: ["1,000 years", "2,000 years", "3,500 years", "Over 5,000 years"],
    correctAnswer: "Over 5,000 years",
    justification: "Yoga was first documented in ancient Vedic texts dating back over 5,000 years, making it one of humanity's oldest spiritual practices."
  },
  {
    id: 14,
    question: "India has the world's largest network of what?",
    options: ["Highways", "Post offices", "Banks", "Hospitals"],
    correctAnswer: "Post offices",
    justification: "India operates over 150,000 post offices, the largest postal network in the world, reaching even the most remote villages."
  },
  {
    id: 15,
    question: "How many UNESCO World Heritage Sites does India have?",
    options: ["15", "25", "32", "42"],
    correctAnswer: "42",
    justification: "India boasts 42 UNESCO World Heritage Sites, showcasing its incredible historical, cultural, and natural diversity."
  },
  {
    id: 16,
    question: "What year did India launch its Mars mission (Mangalyaan)?",
    options: ["2003", "2008", "2013", "2018"],
    correctAnswer: "2013",
    justification: "India's Mars Orbiter Mission launched in 2013, making India the first nation to reach Mars orbit on its first attempt."
  },
  {
    id: 17,
    question: "How much did India's Mars mission cost compared to the Hollywood movie \"Gravity\"?",
    options: ["Double the cost", "Same cost", "Half the cost", "Less than the movie"],
    correctAnswer: "Less than the movie",
    justification: "India's Mars mission cost only $74 million, less than the $100 million budget of the Hollywood film \"Gravity,\" showcasing incredible cost efficiency."
  },
  {
    id: 18,
    question: "India is the birthplace of which mathematical concept besides zero?",
    options: ["Algebra", "Trigonometry", "Geometry", "Calculus"],
    correctAnswer: "Trigonometry",
    justification: "Ancient Indian mathematicians developed trigonometry, with concepts found in texts dating back to the 5th century CE."
  },
  {
    id: 19,
    question: "How many plant species are found in India?",
    options: ["15,000", "25,000", "35,000", "Over 45,000"],
    correctAnswer: "Over 45,000",
    justification: "India is one of the world's mega-biodiversity hotspots with over 45,000 plant species, representing incredible ecological wealth."
  },
  {
    id: 20,
    question: "The world's first university was established in India. How many students did it accommodate?",
    options: ["2,000 students", "5,000 students", "7,500 students", "Over 10,000 students"],
    correctAnswer: "Over 10,000 students",
    justification: "Nalanda University, founded in the 5th century CE, accommodated over 10,000 students from across Asia, making it the world's first residential university."
  }
];
