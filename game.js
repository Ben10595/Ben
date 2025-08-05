const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Spielstatus
let gameStarted = false;
let gameOver = false;

// Maus-Cursor
const cursor = {
    x: 0,
    y: 0,
    radius: 5, // Größe des Cursors
};

// Pfaddefinition (Rechtecke: {x, y, breite, höhe})
const path = [
    { x: 0, y: 250, width: 150, height: 100 },
    { x: 150, y: 150, width: 100, height: 250 },
    { x: 250, y: 150, width: 200, height: 100 },
    { x: 350, y: 250, width: 100, height: 250 },
    { x: 450, y: 350, width: 200, height: 100 },
    { x: 650, y: 150, width: 150, height: 300 }
];

// Start- und Zielbereiche
const startArea = { x: 10, y: 280, width: 50, height: 50 };
const endArea = { x: 740, y: 280, width: 50, height: 50 };

// Funktion zum Zeichnen des Spiels
function draw() {
    // Hintergrund löschen
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Wände zeichnen (alles außerhalb des Pfades)
    ctx.fillStyle = '#333'; // Wandfarbe
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Pfad zeichnen
    ctx.fillStyle = '#eee'; // Pfadfarbe
    path.forEach(rect => {
        ctx.fillRect(rect.x, rect.y, rect.width, rect.height);
    });

    // Startbereich zeichnen
    ctx.fillStyle = 'green';
    ctx.fillRect(startArea.x, startArea.y, startArea.width, startArea.height);
    ctx.fillStyle = 'white';
    ctx.font = '16px Arial';
    ctx.fillText('Start', startArea.x + 5, startArea.y + 30);


    // Zielbereich zeichnen
    ctx.fillStyle = 'red';
    ctx.fillRect(endArea.x, endArea.y, endArea.width, endArea.height);
    ctx.fillStyle = 'white';
    ctx.fillText('Ziel', endArea.x + 10, endArea.y + 30);


    // Maus-Cursor zeichnen
    if (gameStarted && !gameOver) {
        ctx.beginPath();
        ctx.arc(cursor.x, cursor.y, cursor.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'blue';
        ctx.fill();
        ctx.closePath();
    }
}

// Funktion zur Überprüfung der Kollision
function checkCollision() {
    if (!gameStarted || gameOver) return;

    // Pixeldaten unter dem Cursor abrufen
    const pixel = ctx.getImageData(cursor.x, cursor.y, 1, 1).data;
    const color = `rgb(${pixel[0]}, ${pixel[1]}, ${pixel[2]})`;

    // Annahme: Wandfarbe ist '#333', was rgb(51, 51, 51) ist.
    if (pixel[0] === 51 && pixel[1] === 51 && pixel[2] === 51) {
        gameOver = true;
        alert('Game Over! Du hast die Wand berührt.');
        resetGame();
    }

    // Überprüfen, ob das Ziel erreicht wurde
    if (cursor.x > endArea.x && cursor.x < endArea.x + endArea.width &&
        cursor.y > endArea.y && cursor.y < endArea.y + endArea.height) {
        gameOver = true;
        alert('Super! Du hast das Ziel erreicht!');
        resetGame();
    }
}


// Spiel zurücksetzen
function resetGame() {
    gameStarted = false;
    gameOver = false;
    draw();
}

// Event-Listener für Mausbewegungen
canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    cursor.x = e.clientX - rect.left;
    cursor.y = e.clientY - rect.top;

    if (!gameStarted && !gameOver) {
        // Spiel starten, wenn die Maus in den Startbereich kommt
        if (cursor.x > startArea.x && cursor.x < startArea.x + startArea.width &&
            cursor.y > startArea.y && cursor.y < startArea.y + startArea.height) {
            gameStarted = true;
        }
    }

    // Neu zeichnen und Kollision prüfen
    draw();
    if(gameStarted) {
       checkCollision();
    }
});

// Event-Listener für das Verlassen des Canvas
canvas.addEventListener('mouseleave', () => {
    if (gameStarted && !gameOver) {
        gameOver = true;
        alert('Game Over! Du hast den Spielbereich verlassen.');
        resetGame();
    }
});

// Initiales Zeichnen
draw();
