const si = document.getElementById("si");
const no = document.getElementById("no");
const fase1 = document.getElementById("fase1");
const fase2 = document.getElementById("fase2");
const sobre = document.getElementById("sobre");
const sello = document.getElementById("sello");
const carta = document.getElementById("carta");
const musica = document.getElementById("musica");

let escapes = 0;

/* BOTÓN NO */
no.onmouseover = () => {
    if (escapes < 10) {  musica.play();
        let x = Math.random() * (window.innerWidth - 100);
        let y = Math.random() * (window.innerHeight - 50);

        no.style.position = "absolute";
        no.style.left = x + "px";
        no.style.top = y + "px";

        escapes++;
    } else {
        no.remove();
    }
};

/* BOTÓN SI */
si.onclick = () => {
    musica.play(); // 💥 empieza aquí
    fase1.style.display = "none";
    fase2.classList.remove("oculto");
};

/* ROMPER SELLO */
sello.onclick = () => {
    sello.classList.add("romper");

    setTimeout(() => {
        sobre.classList.add("abrir");

        setTimeout(() => {
            // 📜 carta sale
        carta.classList.add("sacar");
escribirTexto(); // 💥 activar efecto

            // 💥 CLAVE: sacar carta del sobre
            setTimeout(() => {
                document.body.appendChild(carta);
                carta.classList.add("flotando");

                // 💨 ahora sí desaparece el sobre
                sobre.classList.add("desaparecer");

                setTimeout(() => {
                    sobre.style.display = "none";
                }, 800);

            }, 700);

            musica.play();
            lluvia();

        }, 800);

    }, 300);
};

/* LLUVIA */
function lluvia() {
    const cont = document.getElementById("lluvia");

    setInterval(() => {
        let corazon = document.createElement("div");
        corazon.classList.add("corazon");
        corazon.innerText = "💖";

        corazon.style.left = Math.random() * window.innerWidth + "px";
        corazon.style.animationDuration = (Math.random() * 3 + 2) + "s";

        cont.appendChild(corazon);

        setTimeout(() => corazon.remove(), 5000);
    }, 200);
}
/* TEXTO QUE SE VA A ESCRIBIR */
const mensaje = `Entre estrellas suaves y cielos infinitos,
te encuentro brillando, más que mil universos escritos.
No eres solo luz, eres calma y poesía,
eres ese rincón donde descansa mi alegría.

Como tulipán que florece en silencio,
llevas belleza sin buscar ningún reconocimiento,
y en cada pétalo guardas ternura y verdad,
una dulzura que no conoce la maldad.

Si el cielo hablara, diría tu nombre despacio,
porque ni las constelaciones llenan tanto espacio
como lo hace tu risa, tan pura y sincera,
como si el mundo mejorara cuando tú estuvieras.

Tienes un corazón más grande que el firmamento,
donde caben sueños, cariño y sentimientos,
y sin darte cuenta, iluminas caminos,
como estrellas guiando destinos.

Si pudiera pedirle algo al universo esta vez,
sería quedarme en tu órbita, sin querer caer,
porque en medio de todo lo que existe y florece…
tú eres lo más bonito que el cielo me ofrece.
Eres muy especial para mí 💖
Gracias por estar en mi vida ✨`;

/* EFECTO MAQUINA DE ESCRIBIR */
function escribirTexto() {
    const elemento = document.getElementById("texto");
    let i = 0;

    function escribir() {
        if (i < mensaje.length) {
            elemento.innerHTML += mensaje.charAt(i);
            i++;
            setTimeout(escribir, 40); // velocidad
        }
    }

    escribir();
}