// Three sets of elements, each with its own way of going extinct.
// Clicking one item affects just that item; METEOR ME affects them all.

const orderedListItems = document.querySelectorAll('ol li');
const unorderedListItems = document.querySelectorAll('ul li');
const images = document.querySelectorAll('img');
const meteorButton = document.querySelector('#destroy-all');

// ----- Helper functions (stretch goal 2) -----
// Each style change is written once here, and used by both the
// single-item clicks and the METEOR ME button.

function crossOut(element) {
  element.style.textDecoration = 'line-through';
}

// style.css transitions opacity on these over 2 seconds, so they fade
function fadeAway(element) {
  element.style.opacity = 0;
}

// style.css transitions width on images over 2 seconds, so they shrink
function collapse(element) {
  element.style.width = '0px';
}

// ----- Click one item -----
// event.target is the element that was clicked, so one listener
// function works for every item in its list.

function crossOutClicked(event) {
  crossOut(event.target);
}

function fadeAwayClicked(event) {
  fadeAway(event.target);
}

function collapseClicked(event) {
  collapse(event.target);
}

// forEach instead of a for...of loop (stretch goal 1)
orderedListItems.forEach(function (listItem) {
  listItem.addEventListener('click', crossOutClicked);
});

unorderedListItems.forEach(function (listItem) {
  listItem.addEventListener('click', fadeAwayClicked);
});

images.forEach(function (image) {
  image.addEventListener('click', collapseClicked);
});

// ----- METEOR ME: everything at once -----
// One function, one listener: it loops through all three sets.

function meteorMe() {
  orderedListItems.forEach(crossOut);
  unorderedListItems.forEach(fadeAway);
  images.forEach(collapse);
}

meteorButton.addEventListener('click', meteorMe);
