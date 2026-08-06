const ctx = document.getElementById("estoqueChart");

new Chart(ctx, {
    type: "bar",

    data: {
        labels: [
            "Massas",
            "Bebidas",
            "Porcionamentos",
            "Outros",
        ],
        datasets: [{
            label: "Quantidade em Estoque",

            data: [30, 48, 28, 13],

            backgroundColor: [
                "#f59e0b",
                "#3b82f6",
                "#10b981",
                "#ef4444"

            ],
            borderRadius: 8
        }]
    },

    options: {
        responsive: true,

        plugins:{
            legend:{
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const themeToggle = document.getElementById("theme-toggle");

if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
    }else{
        localStorage.setItem("theme", "light");
    }
});

const menuToggle = document.getElementById("menu-toggle");

const sidebar = document.querySelector(".sidebar");

menuToggle.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
});