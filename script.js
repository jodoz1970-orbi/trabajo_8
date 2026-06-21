const CHARACTER_API_URL = 'https://rickandmortyapi.com/api/character/?limit=20';   
const characterContainer = document.getElementById('character-container');

async function fetchCharacters() { 
    try {
        const response = await fetch(CHARACTER_API_URL);
        const data = await response.json();
        displayCharacters(data.results);
    } catch (error) {
        console.error('Error fetching characters:', error);
    }
}

function displayCharacters(characters) {    
    characters.forEach(character => {
        const characterCard = document.createElement('div');
        characterCard.classList.add('character-card');
        characterCard.innerHTML = `
            <img src="${character.image}" alt="${character.name}">
            <h3>${character.name}</h3>      
            <p>Status: ${character.status}</p>
            <p>Species: ${character.species}</p>
        `;
        characterContainer.appendChild(characterCard);
    });
}

fetchCharacters();  

