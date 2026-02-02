const APIURL = "https://api.github.com/users/";

const form = document.getElementById("form");
const search = document.getElementById("search");
const main = document.getElementById("main");

async function getUser(username) {
    try {
        const { data } = await axios(APIURL + username);
        createUserCard(data);
        getRepos(username);
    } catch (err) {
        createErrorCard("❌ User not found");
    }
}

async function getRepos(username) {
    try {
        const { data } = await axios(APIURL + username + "/repos?sort=created");
        addReposToCard(data);
    } catch (err) {
        createErrorCard("❌ Problem loading repos");
    }
}

function createUserCard(user) {
    const cardHTML = `
        <div class="card">
            <img class="avatar" src="${user.avatar_url}" alt="${user.name}">
            <div class="user-info">
                <h2>${user.name || user.login}</h2>
                <p>${user.bio || "No bio available"}</p>
                <ul>
                    <li>👥 ${user.followers} Followers</li>
                    <li>➡️ ${user.following} Following</li>
                    <li>📦 ${user.public_repos} Repos</li>
                </ul>
                <div id="repos"></div>
            </div>
        </div>
    `;
    main.innerHTML = cardHTML;
}

function addReposToCard(repos) {
    const reposEl = document.getElementById("repos");

    repos.slice(0, 6).forEach(repo => {
        const repoEl = document.createElement("a");
        repoEl.classList.add("repo");
        repoEl.href = repo.html_url;
        repoEl.target = "_blank";
        repoEl.innerText = repo.name;
        reposEl.appendChild(repoEl);
    });
}

function createErrorCard(msg) {
    main.innerHTML = `<div class="card"><h2>${msg}</h2></div>`;
}

form.addEventListener("submit", e => {
    e.preventDefault();
    if (search.value.trim()) {
        getUser(search.value.trim());
        search.value = "";
    }
});
