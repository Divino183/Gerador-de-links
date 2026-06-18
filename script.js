const report = document.getElementById('report')
const copy = document.getElementById('copy')

function generate() {
    const input = document.querySelector('input').value
    const message = document.querySelector('#message').value

    if (input == "") {
        alert('Digite um Número')
    }

    const url = `https://wa.me/${input}?text=${encodeURIComponent(message)}`;

    report.innerHTML = url;
}

copy.addEventListener('click', () => {
    const link = report.value;

    if (link) {
        window.open(link, '_blank')
    }else {
        alert('Gera um link primeiro')
    }
})