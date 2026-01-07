let quotes = [
  `“Every Master once a beginner.”__   
             
  Robin Sharma`,
  `“If you tell the truth, you don't have to remember anything.”
                ___ Mark Twain`,
  `“To live is the rarest thing in the world. Most people exist, that is all.”
__ Oscar Wilde`,
  `“A friend is someone who knows all about you and still loves you.”__Elbert Hubbard`,
  `“Live as if you were to die tomorrow. Learn as if you were to live forever.”
__ Mahatma Gandhi`,
  `“We accept the love we think we deserve.”
__ Stephen Chbosky, The Perks of Being a Wallflower`,
  `“Insanity is doing the same thing, over and over again, but expecting different results.”
__ Narcotics Anonymous`,
  `“It is better to be hated for what you are than to be loved for what you are not.”
__ Andre Gide, Autumn Leaves`,
  `“You only live once, but if you do it right, once is enough.”
__ Mae West`,
];

function Qgenerator() {
  let message = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quotes").innerHTML = message;
}
