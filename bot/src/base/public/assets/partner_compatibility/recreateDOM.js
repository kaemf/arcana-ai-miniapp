function recreateDOM() {
    const container = document.querySelector('.text-container__viewer');

    container.innerHTML = '';

    container.innerHTML = `<div class="text-content-of-viewer"></div>`
}