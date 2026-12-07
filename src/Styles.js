/**
 * Проверяет, есть ли у элемента заданный CSS-класс.
 * Возвращает true или false.
 */
export function hasClass(elem, elemClass) {
    return elem.classList.contains(elemClass);
}

/**
 * Добавляет элементу указанный CSS-класс.
 * Ничего не возвращает.
 */
export function addClass(elem, elemClass) {
    elem.classList.add(elemClass);
}

/**
 * Удаляет у элемента указанный CSS-класс.
 * Ничего не возвращает.
 */
export function removeClass(elem, elemClass) {
    elem.classList.remove(elemClass);
}

/**
 * Переключает CSS-класс у элемента (добавляет, если нет, и удаляет, если есть).
 * Ничего не возвращает.
 */
export function toggleClass(elem, elemClass) {
    elem.classList.toggle(elemClass);
}
