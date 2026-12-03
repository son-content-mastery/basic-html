// JavaScript: add behavior to the existing HTML button.
const button = document.querySelector('#details-button');
const message = document.querySelector('#message');

let isExpanded = false;

button.addEventListener('click', function () {
    isExpanded = !isExpanded;

    if (isExpanded) {
        message.textContent = 'We provide Contact Center, Digital Marketing and Business Improvement solutions.';
        button.textContent = 'Show less';
    } else {
        message.textContent = 'Discover our services below.';
        button.textContent = 'Learn more';
    }
});
