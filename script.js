const pages = {
    impressum: `
        <h1>Impressum</h1>
        <p><strong>Angaben gemäß § 5 TMG</strong></p>
        <p>Oskar Leo Zerbe<br>Graf-Thoerring-Str. 46<br>82216 Maisach</p>
        <h3>Kontakt</h3>
        <p>Email: zerberustattoo@gmail.com</p>
    `,
    kontakt: `
        <h1>Kontakt</h1>
        <div style="text-align:center">
            <div style="width:150px; height:150px; background:#ddd; border-radius:50%; margin: 0 auto 20px;"></div>
            <h2>Oskar Leo Zerbe</h2>
            <p>Tattoo Artist / Designer</p>
            <p>@zerberus_tattoo</p>
        </div>
    `
};

function showPage(pageId) {
    const container = document.getElementById('overlay-container');
    const content = document.getElementById('content-area');
    content.innerHTML = pages[pageId];
    container.classList.remove('hidden');
}

function hidePage() {
    document.getElementById('overlay-container').classList.add('hidden');
}