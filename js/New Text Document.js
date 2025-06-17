const quotes = [
  { quote: "Believe in yourself and all that you are.", author: "Christian D. Larson" },
  { quote: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid", author: " John 14:27" },
  { quote: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { quote: "What we think, we become.", author: "Buddha" },
  { quote: "Happiness depends upon ourselves.", author: "Aristotle" },
  { quote:  "Trust in the Lord with all your heart, and do not lean on your own understanding. In all your ways acknowledge him, and he will make straight your paths." ,author:"Proverbs 3:5-6 "},
  { quote:" The name of the LORD is a fortified tower; the righteous run to it and are safe.",author: "proverbs 18:10"},
  { quote:"Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort",author:" Corinthians 1:3"},
    { quote:"Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort",author:" Corinthians 1:3"},
    { quote:" For I am the LORD your God who takes hold of your right hand and says to you, Do not fear; I will help you.",author:" Isaiah 41:13"},
    { quote:" I love you, LORD, my strength.",author:" Psalms 18:1"},
    { quote:"2 The LORD is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge, my shield and the horn of my salvation, my stronghold.",author:"Psalms 18:1-2"},
    { quote:"3 Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfortwho comforts us in all our troubles, so that we can comfort those in any trouble with the comfort we ourselves receive from God",author:" Corinthians 1:3-4"},
    { quote:"Now the Lord is the Spirit, and where the Spirit of the Lord is, there is freedom.",author:" Corinthians 3:17"},
   
];

const btn = document.getElementById("generate");
const quoteText = document.getElementById("quote");
const authorText = document.getElementById("author");

btn.onclick = function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const quote = quotes[randomIndex];
  quoteText.textContent = `"${quote.quote}"`;
  authorText.textContent = `- ${quote.author}`;
};
