const canvas =
document.getElementById("wheel");

const ctx =
canvas.getContext("2d");

const textarea =
document.getElementById("optionInput");

const result =
document.getElementById("result");

let spinning = false;
let currentRotation = 0;

let history =
JSON.parse(
localStorage.getItem(
"wheelHistory"
)
) || [];

const defaultOptions = [
    "Makan Bakso",
    "Main Game",
    "Tidur",
    "Belajar",
    "Nonton",
    "Jalan-Jalan"
];

let options =
JSON.parse(
localStorage.getItem(
"wheelOptions"
)
) || defaultOptions;

textarea.value =
options.join("\n");

const colors = [
"#FF6384",
"#36A2EB",
"#FFCE56",
"#4BC0C0",
"#9966FF",
"#FF9F40",
"#22C55E",
"#EC4899",
"#06B6D4",
"#F97316"
];

function drawWheel(){

    const size =
    canvas.width;

    const center =
    size / 2;

    const radius =
    center - 20;

    ctx.clearRect(
        0,
        0,
        size,
        size
    );

    const arc =
    (2 * Math.PI) /
    options.length;

    for(
        let i = 0;
        i < options.length;
        i++
    ){

        ctx.beginPath();

        ctx.moveTo(
            center,
            center
        );

        ctx.fillStyle =
        colors[
            i %
            colors.length
        ];

        ctx.arc(
            center,
            center,
            radius,
            i * arc,
            (i + 1) * arc
        );

        ctx.fill();

        ctx.save();

        ctx.translate(
            center,
            center
        );

        ctx.rotate(
            i * arc +
            arc / 2
        );

        ctx.fillStyle =
        "#000";

        ctx.font =
        "16px Arial";

        ctx.textAlign =
        "right";

        ctx.fillText(
            options[i],
            radius - 15,
            5
        );

        ctx.restore();
    }

    ctx.beginPath();

    ctx.arc(
        center,
        center,
        35,
        0,
        Math.PI * 2
    );

    ctx.fillStyle =
    "#fff";

    ctx.fill();
}

function saveOptions(){

    const newOptions =
    textarea.value
    .split("\n")
    .map(v=>v.trim())
    .filter(v=>v);

    if(
        newOptions.length < 2
    ){
        alert(
        "Minimal 2 opsi"
        );
        return;
    }

    options =
    newOptions;

    localStorage.setItem(
        "wheelOptions",
        JSON.stringify(
            options
        )
    );

    drawWheel();
}

function spin(){

    if(spinning)
    return;

    spinning = true;

    canvas.style.boxShadow =
    "0 0 50px #60a5fa,0 0 120px #3b82f6";

    const winner =
    Math.floor(
        Math.random() *
        options.length
    );

    const arc =
    360 /
    options.length;

    const stopAngle =
    360 -
    (
        winner * arc +
        arc / 2
    );

    currentRotation +=
    1800 +
    stopAngle;

    canvas.style.transition =
    "transform 3s cubic-bezier(.17,.67,.15,1)";

    canvas.style.transform =
    `rotate(${currentRotation}deg)`;

    setTimeout(()=>{

        const winnerText =
        options[winner];

        result.innerHTML =
        `🎉 Hasil: <b>${winnerText}</b>`;

        history.unshift(
            winnerText
        );

        if(
            history.length > 50
        ){
            history.pop();
        }

        localStorage.setItem(
            "wheelHistory",
            JSON.stringify(
                history
            )
        );

        canvas.style.boxShadow =
        "0 0 30px rgba(59,130,246,.4),0 0 80px rgba(59,130,246,.25)";

        spinning = false;

    },3000);
}

function renderHistory(){

    const list =
    document.getElementById(
        "historyList"
    );

    list.innerHTML = "";

    if(
        history.length === 0
    ){

        list.innerHTML =
        "<li>Belum ada riwayat</li>";

        return;
    }

    history.forEach(item=>{

        const li =
        document.createElement(
            "li"
        );

        li.textContent =
        item;

        list.appendChild(li);
    });
}

document
.getElementById("spinBtn")
.addEventListener(
"click",
spin
);

document
.getElementById("saveBtn")
.addEventListener(
"click",
saveOptions
);

document
.getElementById("clearBtn")
.addEventListener(
"click",
()=>{

    if(
    !confirm(
    "Hapus semua opsi?"
    )
    ) return;

    options = [
        "Opsi 1",
        "Opsi 2"
    ];

    textarea.value =
    options.join("\n");

    localStorage.removeItem(
        "wheelOptions"
    );

    drawWheel();
});
const modal =
document.getElementById(
"historyModal"
);

document
.getElementById(
"historyBtn"
)
.addEventListener(
"click",
()=>{

    renderHistory();

    modal.style.display =
    "flex";
});

document
.getElementById(
"closeHistory"
)
.addEventListener(
"click",
()=>{

    modal.style.display =
    "none";
});

document
.getElementById(
"clearHistoryBtn"
)
.addEventListener(
"click",
()=>{

    if(
    !confirm(
    "Hapus seluruh riwayat?"
    )
    ) return;

    history = [];

    localStorage.removeItem(
        "wheelHistory"
    );

    renderHistory();
});

window.addEventListener(
"click",
e=>{

    if(
        e.target === modal
    ){
        modal.style.display =
        "none";
    }
});

drawWheel();