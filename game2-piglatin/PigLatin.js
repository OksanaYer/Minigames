function piglat (phrase){
    translated = []
    const vowels = ["a", "e","u", "i", "o", "y"];
    const consonants = [
  'b','c','d','f','g','h','j','k','l','m',
  'n','p','q','r','s','t','v','w','x','y','z'
];

    let words = phrase.split(" ");
    for (let i=0, i< words.lenght(), i++){
        let word = words[i];
        let firstL = word[0];
        let secondL = word[1];
        if (vowels.includes(firstL)) { 
            return word+"way";
        }
        if (consonants.includes(firstL) && consonants.includes(secondL)) {
            return word.slice(2) + word.slice(0, 2) + "ay"
        }
        if (consonants.includes(firstL) && vowels.includes(secondL)) {
            return word.slice(1)+firstL+"ay"
        }
    } 
}






