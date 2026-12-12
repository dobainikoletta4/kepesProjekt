var teszt = new Kepek( 1,"https:\/\/picsum.photos\/id\/88\/500\/400","Hegy", 200, 300 )

console.assert(teszt.getId() === 1, "Hiba a setId() metódus működésében!")
console.assert(teszt.getUrl() === "https:\/\/picsum.photos\/id\/88\/500\/400", "Hiba a setUrl() metódus működésében!")
console.assert(teszt.getAuthor() === "Hegy", "Hiba a setAuthor() metódus működésében!")
console.assert(teszt.getHeight() === 200, "Hiba a setHeight() metódus működésében!")
console.assert(teszt.getWidth() === 300, "Hiba a setWidth() metódus működésében!")
