import { populateMenuButton } from "./index.js";

export let contentDiv = document.getElementById('content');

export function populateHome(){
    console.log('Populating the home page')
    
    let temp;

    temp = document.createElement('h1');
    temp.innerText = 'Welcome to The Witcher\'s Hearth';
    contentDiv.appendChild(temp);
    
    temp = document.createElement('p')
    temp.innerText = 'Step into a realm of rustic charm and hearty feasts, inspired by the tales of Geralt of Rivia. Our tavern offers robust meals, crafted with the finest ingredients, fit for a witcher or weary traveler alike.';
    contentDiv.appendChild(temp);

    temp = document.createElement('p')
    temp.innerText = 'From roasted boar to our signature White Wolf Stew, every dish tells a story. Warm your soul by our hearth and join us for an unforgettable dining experience.';
    contentDiv.appendChild(temp);

    temp = document.createElement('button');
    temp.onclick = function() {populateMenuButton();};
    temp.innerText = 'View Our Menu';
    temp.className = 'cta-button';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2')
    temp.innerText = 'Hours of Operation';
    contentDiv.appendChild(temp);

    temp = document.createElement('p')
    temp.innerText = 'Monday - Friday: 11:00 AM - 10:00 PM \n Saturday - Sunday: 10:00 AM - 11:00 PM';
    contentDiv.appendChild(temp);

    temp = document.createElement('h2')
    temp.innerText = 'Location';
    contentDiv.appendChild(temp);

    temp = document.createElement('p')
    temp.innerText = '12 Kaer Morhen Way, Novigrad, Temeria';
    contentDiv.appendChild(temp);

    console.log('Finished populating the home page')
}