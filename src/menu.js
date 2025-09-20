let contentDiv = document.getElementById('content');

export function populateMenu(){
    console.log('Populating the menu page')
    
    let temp, temp1;

    temp = document.createElement('h1');
    temp.innerText = 'Menu at The Witcher\'s Hearth';
    contentDiv.appendChild(temp);
    
    temp = document.createElement('h2')
    temp.innerText = 'Hearty Mains';
    contentDiv.appendChild(temp);

    temp = document.createElement('div')
    temp.className = 'menu-category';
    contentDiv.appendChild(temp);
    temp1 = document.createElement('p');
    temp1.innerText = 'Roasted Boar: Slow-cooked with wild herbs, served with root vegetables. 12 Crowns';
    temp.appendChild(temp1);
    temp1 = document.createElement('p')
    temp1.innerText = 'White Wolf Stew: Hearty beef and barley stew, infused with Kaer Morhen spices. 10 Crowns';
    temp.appendChild(temp1);
    temp1 = document.createElement('p')
    temp1.innerText = 'Griffin\'s Pie: Savory pastry filled with game and forest mushrooms. 11 Crowns';
    temp.appendChild(temp1);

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

    console.log('Finished populating the menu page')
}