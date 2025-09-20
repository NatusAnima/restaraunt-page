let contentDiv = document.getElementById('content');

export function populateAbout(){
    console.log('Populating the about page')
    
    let temp;

    temp = document.createElement('h1');
    temp.innerText = 'About The Witcher\'s Hearth';
    contentDiv.appendChild(temp);
    
    temp = document.createElement('p');
    temp.innerText = 'Nestled in the heart of Novigrad, The Witcher\'s Hearth is a tavern born from the legends of Geralt of Rivia and the rugged spirit of the Continent. Founded by a retired bard and a former witcher, our hearth offers a sanctuary for travelers, adventurers, and locals seeking hearty meals and tales by the fire.';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2');
    temp.innerText = 'Our Story';
    contentDiv.appendChild(temp);

    temp = document.createElement('p');
    temp.innerText = 'Inspired by the camaraderie of Kaer Morhen, our tavern opened its doors in 1272, offering a place where stories are shared as freely as our Toussaint Mead. Every plank and stone in our hall echoes the resilience of those who brave the Wild Hunt.';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2');
    temp.innerText = 'Our Staff';
    contentDiv.appendChild(temp);

    temp = document.createElement('p');
    temp.innerText = 'Meet our innkeeper, Vesemir the Elder, whose wisdom rivals that of the School of the Wolf, and our head cook, Triss, who crafts dishes with a touch of magic. Our servers, trained in the art of hospitality, ensure every guest feels like a hero of their own saga.';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2');
    temp.innerText = 'Hours of Operation';
    contentDiv.appendChild(temp);

    temp = document.createElement('p');
    temp.innerText = 'Monday - Friday: 11:00 AM - 10:00 PM \n Saturday - Sunday: 10:00 AM - 11:00 PM';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2');
    temp.innerText = 'Location';
    contentDiv.appendChild(temp);

    temp = document.createElement('p');
    temp.innerText = '12 Kaer Morhen Way, Novigrad, Temeria';
    contentDiv.appendChild(temp);

    temp = document.createElement('button');
    temp.innerText = 'Make a Reservation';
    temp.className = 'cta-button';
    contentDiv.appendChild(temp);

    console.log('Finished populating the about page')
}