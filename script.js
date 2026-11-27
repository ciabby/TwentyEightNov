let contents = [
    { titolo: "C'è casino sul divano?", sottotitolo: "Strane storie girano sullo spawnpoint", missione: "Il divano risulta essere il boss definitivo, molti soggetti l'hanno passata pulendolo.", immagine: "assets/divano.png" },
    { titolo: "Percorso dell'inferno al letto", sottotitolo: "Si dice sia la strada del caos calcolato", missione: "Il cammino risulta molto inutilizzabile, molti consigliano di estirpare dalla base tutto il male...", immagine: "assets/inferno.png" },
    { titolo: "Memory show", sottotitolo: "Per poter sbloccare il finale dei ragazzi hanno dovuto memorizzare tutto", missione: "Molti non sanno che studiare a memoria qualcosa magari per una futura verifica porta alla soluzione del quesito...", immagine: "assets/memory.png" }
];

// ✉️ LA LETTERINA: scrivi qui il testo che apparirà sulla pergamena
const lettera = {
    titolo: "Julsss, ma che faiiii....",
    paragrafi: [
        "Ciaoooo...",
        "Sai che non sono persona da letterine solitamente, però oggi questa la scrivo per te.",
        "Non sono una persona che mostra tanto il quanto tiene alle persone, ma oggi ce se prova daje.",
        "Oggi è il tuo birthdayyy, non è un giorno qualunque, ma un giorno speciale.",
        "(non da fare lettere perche vanno fatte sempre ma si)",
        "Riuscire a trovare qualcosa da dire è difficile, devo evitare di essere troppo shy e allo stesso tempo dire qualcosa...",
        " ",
        "Ci conosciamo ormai da quasi un anno, un anno il quale ci siamo conosciuti tanto, riusciti a sapere quando c'è qualcosa e a fidarci l'un dell'altro",
        "Non dico grazie perche se doveva capitare doveva capitare, o vuoi o non vuoi stavi amica di sto psicopatico vah, crazy but yeah.",
        "Ma posso dire di essere fortunato perche nonostante i 1000 litigi e i mille problemi continuiamo a essere amici riuscendo a trovare una soluzione,",
        "che sembra banale ma non lo è...",
        " ",
        "Tra periodi dove ci sentiamo di piu e periodi dove parliamo quasi nulla, ci sono i periodi perfetti, periodi dove parliamo il giusto e ci aggiorniamo su tutto,",
        "periodi che non tutti riescono a trovare, esempio riuscire a trovare il tempo di parlare ormai risulta difficile tra lezioni e tutto ma quelle volte che si trova parliamo anche troppo hahaha,",
        "tra il doversi aggiornare e chiedere consigli.",
        "la cosa buona è che quando c'è bisogno di qualcosa sappiamo di poter contare l'uno con l'altro,",
        "cosa che da molta sicurezza in una amicizia, tutto questo casino però è per dire una cosa.",
        " ",
        "Grazie che riusciamo a capirci e rubarci ogni tanto tempo<3"
    ],
    firma: "~Manu<3"
};

const STORAGE_KEY = "missioni-consegnate";

function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (Array.isArray(saved) && saved.length === contents.length) return saved.map(Boolean);
    } catch (e) {}
    return contents.map(() => false);
}

function saveState() {
    try {
        const cards = document.querySelectorAll(".card");
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...cards].map(c => c.classList.contains("done"))));
    } catch (e) {}
}

function setDone(card, index, isDone, save = true) {
    card.classList.toggle("done", isDone);
    const btn = card.querySelector(".done-btn");
    btn.textContent = isDone ? "✓ Consegnata" : "Segna come consegnata";
    btn.setAttribute("aria-pressed", isDone);
    if (save) saveState();
}

function checkAllDone() {
    const cards = [...document.querySelectorAll(".card")];
    const all = cards.every(c => c.classList.contains("done"));
    const door = document.querySelector(".secret-door");
    if (all && !door) createDoor();
    if (!all && door) door.remove();
}

function createDoor() {
    const door = document.createElement("button");
    door.type = "button";
    door.className = "secret-door";
    door.setAttribute("aria-label", "Apri la zona segreta");
    door.innerHTML = '<span class="door-knob"></span>';
    door.addEventListener("click", openSecretZone);
    document.body.appendChild(door);
}

function openSecretZone() {
    const container = document.querySelector(".container");
    const door = document.querySelector(".secret-door");
    container.classList.add("fade-out");
    door.classList.add("fade-out");

    setTimeout(() => {
        container.remove();
        door.remove();

        const zone = document.createElement("div");
        zone.className = "secret-zone";

        const scroll = document.createElement("div");
        scroll.className = "scroll";

        const paper = document.createElement("div");
        paper.className = "scroll-paper";

        const lines = [
            ["scroll-title", lettera.titolo],
            ...lettera.paragrafi.map(p => ["scroll-text", p]),
            ["scroll-sign", lettera.firma]
        ];
        lines.forEach(([cls, text], i) => {
            const el = document.createElement("p");
            el.className = cls;
            el.textContent = text;
            // ogni riga appare dopo l'apertura della pergamena, una dopo l'altra
            el.style.animationDelay = `${1.4 + i * 0.7}s`;
            paper.appendChild(el);
        });

        scroll.innerHTML = '<div class="scroll-rod"></div>';
        scroll.appendChild(paper);
        scroll.insertAdjacentHTML("beforeend", '<div class="scroll-rod"></div>');
        zone.appendChild(scroll);
        document.body.appendChild(zone);

        // l'altezza finale dipende dalla lunghezza del testo: la misuro e la passo al CSS
        paper.style.setProperty("--h", paper.scrollHeight + 40 + "px");

        // a fine animazione tolgo ogni limite di altezza (così il testo non viene mai tagliato)
        paper.addEventListener("animationend", (e) => {
            if (e.target !== paper) return;
            paper.style.animation = "none";
            paper.style.maxHeight = "none";
        });
    }, 700);
}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.createElement("div");
    container.className = "container";
    document.body.appendChild(container);

    const state = loadState();

    contents.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = `card card-${index + 1}`;

        card.innerHTML = `
            <div class="card-inner">
                <div class="front-card">
                    <img src="${item.immagine}" alt="Immagine carta" class="card-img">
                    <h1 class="title">${item.titolo}</h1>
                    <p class="subtitle">${item.sottotitolo}</p>
                    <span class="done-badge" aria-hidden="true">✓</span>
                </div>
                <div class="back-card">
                    <h2>Missione</h2>
                    <p>${item.missione}</p>
                    <button type="button" class="done-btn">Segna come consegnata</button>
                </div>
            </div>
        `;

        card.addEventListener("click", () => {
            card.classList.toggle("flipped");
        });

        const btn = card.querySelector(".done-btn");
        btn.addEventListener("click", (e) => {
            e.stopPropagation(); // non deve girare la card
            const isDone = !card.classList.contains("done");
            setDone(card, index, isDone);
            checkAllDone();
        });

        setDone(card, index, state[index], false);

        container.appendChild(card);
    });

    checkAllDone();
});