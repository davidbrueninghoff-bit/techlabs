function textAnalyer(text) {
  // make it lowercase
  text = text.toLowerCase();
  // punctuation
  text = text.replace(/[^a-z0-9\s]/g, " ");
  // split in words
  let words = text.split(" ");
  // delete empty values
  let cleanWords = [];
  for (let i = 0; i < words.length; i++) {
    if (words[i].trim() !== "") {
      cleanWords.push(words[i]);
    }
  }
  // total words
  let totalWords = cleanWords.length;
  // length of words
  let sumLengths = 0;
  for (let i = 0; i < cleanWords.length; i++) {
    sumLengths += cleanWords[i].length;
  }
  let averageWordLength = 0;
  if (totalWords > 0) {
    averageWordLength = Math.round((sumLengths / totalWords) * 100) / 100;
  }
  // word count
  let counts = {};

  for (let i = 0; i < cleanWords.length; i++) {
    let w = cleanWords[i];
    if (counts[w]) {
      counts[w] = counts[w] + 1;
    } else {
      counts[w] = 1;
    }
  }
  // unique words
  let uniqueWords = Object.keys(counts).length;
  // top 5 sort
  let sorted = Object.entries(counts).sort(function(a, b) {
    return b[1] - a[1];
  });

  let top5 = sorted.slice(0, 5).map(function(item) {
    return {
      word: item[0],
      count: item[1]
    };
  });

  return {
    totalWords: totalWords,
    uniqueWords: uniqueWords,
    averageWordLength: averageWordLength,
    top5Words: top5
  };
}
 // Füge diesen Kommentar hinzu zum Testing!

exampleText = "I love to code at techlabs. I am also prepared with an macbook, an apple and a notepad." // Great sentence i know haha


console.log(textAnalyer(exampleText))
