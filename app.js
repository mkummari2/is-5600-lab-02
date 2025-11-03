// app.js

document.addEventListener('DOMContentLoaded', () => {
    // Parse JSON data
    const stocksData = JSON.parse(stockContent);
    const userData = JSON.parse(userContent);

    // Select buttons
    const saveButton = document.querySelector('#saveButton');
    const deleteButton = document.querySelector('#deleteButton');

    // Generate the user list initially
    generateUserList(userData, stocksData);

    // Save user info
    saveButton.addEventListener('click', (e) => {
        e.preventDefault();
        const id = document.querySelector('#userID').value;

        for (let i = 0; i < userData.length; i++) {
            if (userData[i].id == id) {
                userData[i].user.firstname = document.querySelector('#firstname').value;
                userData[i].user.lastname = document.querySelector('#lastname').value;
                userData[i].user.address = document.querySelector('#address').value;
                userData[i].user.city = document.querySelector('#city').value;
                userData[i].user.email = document.querySelector('#email').value;

                generateUserList(userData, stocksData);
                break;
            }
        }
    });

    // Delete user
    deleteButton.addEventListener('click', (e) => {
        e.preventDefault();
        const id = document.querySelector('#userID').value;
        const index = userData.findIndex(user => user.id == id);
        if (index > -1) {
            userData.splice(index, 1);
            generateUserList(userData, stocksData);
            // Clear form and portfolio
            document.querySelector('#userID').value = '';
            document.querySelector('#firstname').value = '';
            document.querySelector('#lastname').value = '';
            document.querySelector('#address').value = '';
            document.querySelector('#city').value = '';
            document.querySelector('#email').value = '';
            document.querySelector('.portfolio-list').innerHTML = '';
        }
    });
});

// -------------------- FUNCTIONS -------------------- //

/**
 * Generate user list
 * @param {*} users 
 * @param {*} stocks 
 */
function generateUserList(users, stocks) {
    const userList = document.querySelector('.user-list');
    userList.innerHTML = '';

    users.map(({ user, id }) => {
        const listItem = document.createElement('li');
        listItem.innerText = `${user.lastname}, ${user.firstname}`;
        listItem.setAttribute('id', id);
        userList.appendChild(listItem);
    });

    // Event listener for user clicks
    userList.addEventListener('click', (event) => handleUserListClick(event, users, stocks));
}

/**
 * Handle user click
 * @param {*} event 
 * @param {*} users 
 * @param {*} stocks 
 */
function handleUserListClick(event, users, stocks) {
    const userId = event.target.id;
    const user = users.find(u => u.id == userId);
    if (!user) return;

    populateForm(user);
    renderPortfolio(user, stocks);
}

/**
 * Populate user form
 * @param {*} data 
 */
function populateForm(data) {
    const { user, id } = data;
    document.querySelector('#userID').value = id;
    document.querySelector('#firstname').value = user.firstname;
    document.querySelector('#lastname').value = user.lastname;
    document.querySelector('#address').value = user.address;
    document.querySelector('#city').value = user.city;
    document.querySelector('#email').value = user.email;
}

/**
 * Render portfolio for a user
 * @param {*} user 
 * @param {*} stocks 
 */
function renderPortfolio(user, stocks) {
    const portfolioDetails = document.querySelector('.portfolio-list');
    portfolioDetails.innerHTML = '';

    user.portfolio.map(({ symbol, owned }) => {
        const symbolEl = document.createElement('p');
        const sharesEl = document.createElement('p');
        const actionEl = document.createElement('button');

        symbolEl.innerText = symbol;
        sharesEl.innerText = owned;
        actionEl.innerText = 'View';
        actionEl.setAttribute('id', symbol);

        portfolioDetails.appendChild(symbolEl);
        portfolioDetails.appendChild(sharesEl);
        portfolioDetails.appendChild(actionEl);
    });

    // Event delegation for portfolio buttons
    portfolioDetails.addEventListener('click', (event) => {
        if (event.target.tagName === 'BUTTON') {
            viewStock(event.target.id, stocks);
        }
    });
}

/**
 * View stock info
 * @param {*} symbol 
 * @param {*} stocks 
 */
function viewStock(symbol, stocks) {
    const stockArea = document.querySelector('.stock-form');
    if (!stockArea) return;

    const stock = stocks.find(s => s.symbol == symbol);
    if (!stock) return;

    document.querySelector('#stockName').textContent = stock.name;
    document.querySelector('#stockSector').textContent = stock.sector;
    document.querySelector('#stockIndustry').textContent = stock.subIndustry;
    document.querySelector('#stockAddress').textContent = stock.address;
    document.querySelector('#logo').src = `logos/${symbol}.svg`;
}
