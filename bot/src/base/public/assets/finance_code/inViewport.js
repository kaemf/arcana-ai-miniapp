function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top < (window.innerHeight || document.documentElement.clientHeight) &&
        rect.bottom > 0 &&
        rect.left < (window.innerWidth || document.documentElement.clientWidth) &&
        rect.right > 0
    );
}

function isElementInViewportWhileScrolling(el, container) {
    const rect = el.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();

    // Проверяем, чтобы хотя бы часть элемента была видима в пределах контейнера
    return (
        rect.bottom >= containerRect.top && // нижняя граница элемента ниже верхней границы контейнера
        rect.top <= containerRect.bottom && // верхняя граница элемента выше нижней границы контейнера
        rect.right >= containerRect.left && // правая граница элемента правее левой границы контейнера
        rect.left <= containerRect.right    // левая граница элемента левее правой границы контейнера
    );
}
