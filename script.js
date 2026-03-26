
function hslColor() {
    const h = Math.floor(Math.random() * 361);
    const s = Math.floor(Math.random() * 101);
    const l = Math.floor(Math.random() * 101);
    
    const color = `hsl(${h}, ${s}%, ${l}%)`;
 console.log('Color HSL generado', color);

    return color;
}

function rgbColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    const color = `rgb(${r}, ${g}, ${b})`;
    console.log('Color RGB generado', color);

    return color;
}

function CountSelected() {
    const count = parseInt(document.getElementById('count').value);
    const colorItems = document.querySelectorAll('.color');

    console.log('Count seleccionado:', count);
    console.log('Total de elementos:', colorItems.length);

    colorItems.forEach((item, index) => {
        if (index < count) {
            item.style.display = 'block';
            console.log(`Mostrar elemento index: ${index}`);
        } else {
            item.style.display = 'none';
            console.log(`Ocultar elemento index: ${index}`);
        }
    });
}

function generarPaleta() {
    const format = document.getElementById('format').value;
    const count = parseInt(document.getElementById('count').value);
    const colorItems = document.querySelectorAll('.color');

    console.log('Formato seleccionado:', format);
    console.log('Count seleccionado:', count);
    console.log('Generar Paleta:');

    for (let i = 0; i < count; i++) {
        const color = format === 'hsl' ? hslColor() : rgbColor();

        console.log(`Color generado para index ${i}:`, color);

        colorItems[i].querySelector('.box-color').style.backgroundColor = color;
        colorItems[i].querySelector('.hex-value').textContent = color;
    }

    showToast(`Paleta Generada (${count} colores, ${format.toUpperCase()})`);
}

function showToast(message = 'Generando Paleta...', duration = 2000) {
    const toast = document.getElementById('toast');
    toast.textContent = message;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, duration);
}

document.getElementById('count').addEventListener('change', CountSelected);
document.getElementById('format').addEventListener('change', CountSelected);
document.getElementById('generar-btn').addEventListener('click', () => {
    CountSelected();
    generarPaleta();
});

CountSelected();

