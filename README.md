# Extinction Event

### 🔗 Live site: **[rickrieger.github.io/extinction-event](https://rickrieger.github.io/extinction-event/)**

An **event listener** exercise from the **Code Immersives** bootcamp in New York City (**March 2021**), two days after [DOMosaur](https://github.com/RickRieger/domosaur). It was forked from the instructor's repo. The page has two lists of dinosaur names and a row of dinosaur pictures, and [`main.js`](main.js) makes each one react to clicks. The instructor's original instructions are kept under [Original assignment](#original-assignment-from-the-instructor) below.

**Try it:**

- Click a name in the numbered list to cross it out.
- Click a name in the bulleted list to fade it away.
- Click a picture to watch it shrink to nothing.
- Press **METEOR ME** to do all of that to everything at once.

## What it practices

DOMosaur put one listener on one element. This exercise puts **the same listener on many elements**, and the new piece is the **`event` object**. The browser passes it to every listener, and `event.target` is the element that was actually clicked. So a single function can handle every item in a list:

```js
function crossOutClicked(event) {
  crossOut(event.target);          // whichever <li> was clicked
}

orderedListItems.forEach(function (listItem) {
  listItem.addEventListener('click', crossOutClicked);
});
```

`querySelectorAll` returns a `NodeList`, which has its own `forEach`, so there's no need to turn it into an array first.

**METEOR ME** is the opposite case. It doesn't care which element was clicked, because it changes all of them. It's one function, attached once, that loops through all three sets:

```js
function meteorMe() {
  orderedListItems.forEach(crossOut);
  unorderedListItems.forEach(fadeAway);
  images.forEach(collapse);
}
meteorButton.addEventListener('click', meteorMe);
```

Notice `forEach(crossOut)`, with no parentheses after `crossOut`. That passes the helper function itself, and `forEach` calls it once for each element.

**The animation is all CSS.** `style.css` has `transition: 2s opacity` on the bulleted items and `transition: 2s width` on the pictures. So when JavaScript sets `opacity` to 0 or `width` to 0px, the browser animates the change over two seconds. The JavaScript only says where things should end up.

## Run it

It's a static page, so there's nothing to install: open `index.html` in a browser. It's published with **GitHub Pages** from the `master` branch.

## Cleanup log

### 2026-12-02

My commits were "finished", then "WTHeck" and "slight change" ten minutes later. Everything worked: each kind of click and the METEOR ME button. In "WTHeck" I also fixed the instructor's README, where two sub-points in the walkthrough were indented unevenly and GitHub showed part of it as a code block. That 2021 fix is kept below. The changes here are about doing it the way the walkthrough describes, plus the page itself.

**1. One METEOR ME function instead of 45 listeners**

*Why:* step 4 of the walkthrough asks for one function that loops through all three sets, attached to the button once. Mine looped through each set and attached a **separate listener for every item**: 15 + 15 + 6 = 45 functions on one button. It worked, but each click ran 45 functions to do one job. Now it's one `meteorMe` function (shown above).

Before (one of three loops like this):

```js
for (const listItem of orderedList) {
    button.addEventListener('click', function () {
     listItem.style.textDecoration = 'line-through';
    });
  }
```

After:

```js
function meteorMe() {
  orderedListItems.forEach(crossOut);
  unorderedListItems.forEach(fadeAway);
  images.forEach(collapse);
}
meteorButton.addEventListener('click', meteorMe);
```

**2. Single clicks use `event.target`, and the stretch goals are done**

*Why:* steps 1–3 introduce `event.target`, but I created a new function for every item instead, each one remembering its own item. That works too, but it skipped the exercise's main new idea. Now each list has one listener function that reads `event.target`. I also did the two **stretch goals, in 2026**: `forEach` instead of `for...of`, and helper functions (`crossOut`, `fadeAway`, `collapse`) so each style change is written once and shared by the single clicks and METEOR ME. I removed a commented-out experiment at the end of the file. Behavior is unchanged; I checked each click and the button in a browser.

**3. Made the pictures smaller and added alt text**

*Why:* these are the same six pictures as DOMosaur, up to 1920 pixels wide (**2.6 MB** in total) but shown at 162 pixels. They're replaced with the same 800-pixel copies used there (about **417 KB**). None had **alt text** for screen readers, so I added it. The page title said "Indomitable", left over from the DOMosaur starter; it now says "Extinction Event".

**4. The page fits on phones**

*Why:* six 162px pictures in one row are about 1000px wide, so on a phone the page scrolled sideways. The row now wraps onto more lines, and the page can grow past its fixed 1200px height so the wrapped rows don't overlap. The guidelines said not to change `style.css` for the exercise, so this is a separate block at the end of the file, labeled as 2026. I checked at 375px wide: no sideways scroll.

**5. Small cleanups**

*Why:* a stray `.` after the last `</li>` showed on the page as a lone dot under the numbered list, so I removed it. The `.vscode` folder only set an editor extension's port on my computer, so I removed it too.

**6. Updated the live site and added this README**

*Why:* the page was already on GitHub Pages, so the live site now shows these changes. The instructor's link to the finished example has a typo (`extinciton`) and returns 404; the working address is [extinction-event-solution.surge.sh](http://extinction-event-solution.surge.sh/). The instructor's text below is left as it was.

---

## Original assignment (from the instructor)

### Extinction Event

We'll start at the uninteractive website that is our [starting point](http://extinction-event-starting-point.surge.sh/) and end up at this highly interactive (if not revolutionary) [web app](http://extinciton-event-solution.surge.sh/).

In between, we'll be adding a fair amount of JavaScript to make that happen!

### Setup And Guidelines

* You should get familiar with the `index.html` file, as the tags in there are what you will need to hook into in order to query the elements we'll be adding interactivity to. You are ABSOLUTELY WELCOME to add IDs and classes to make your querying easier or just more in your own personal style, but you also do not need to.

* Similarly, you should get accustomed to what's in `style.css`. There's some Flexbox in there, which isn't the main focus of this page, but is an example of a simply-applied basic layout. You shouldn't change ANYTHING in there!

* But you could and should notice that there are two `transition` rules being applied. These make it so that when those rules are changed--`width` on an `img` or `opacity` on the `li`s in the `ul`--those changes happen over 2 seconds, producing a neat effect. Might `width` and `opacity` be the properties you want to change with JavaScript? They might!

* But all of your actual work should be in your `main.js` file. This is where you're going to work, and this is where you're going to play.


### How To Achieve Extinction - A Walkthrough

1. The first step is our `ol`. The `li`s in there should all have an event listener on them that give them a `line-through` effect on them when they are clicked. The solution here is following the same pattern we did before--query the element, make a function that affects that target, then tie them together with an event listener--but with two additional tricks:
    * We'll need to query ALL of the elements with `querySelectorAll`, which will return an array (or array-like collection) that we can loop through, putting the same event listener on EACH individual item in the collection. (Side note: you can solve this problem by putting an event listener on the `ul` or `li` or `div` parent element, and the event will be passed from the `li`/`img` up to its parent in a process called `bubbling`. This way, you don't have to loop. But then you have to do a bit more work to tell which element it happened to, and clicking the parent will ALSO trigger the event, which means more work as well. We'll say that KISS stands for Keep It Simple in Software in this case.)
    * We'll need to use `event` and its property `target` to figure out which element was actually clicked. Fortunately, the browser will be kind enough to pass the `event` object into our event listener functions, where we can take it in as a parameter if we need it. We haven't needed to do that before, and so while the browser has been passing it in with every call to an event listener, we've been ignoring it. The thing to keep in mind here is that `event.target` is ALWAYS going to be the item that was clicked.
2. Now that we've used those tools to get the first list to apply `line-through` when its items are clicked, we can do the same for the second list and `opacity`.
3. The third one is a little different, but basically the same. We're just using images instead of `li`s, and you can find them by their surrounding `div` instead of `ol`/`ul`.
4. But this last step, the Meteor Me button mass extinction, is hugely different. How do we affect ALL the items we've covered so far on one single button press? It's not actually _that_ different. We'll just have to have a function that, when run, loops through all three sets of elements, applying the correct effect to each set. You don't need the `event` object here, because you don't care WHICH element was interacted with; you're gonna affect them all. Then simply attach that function as an event listener on the button, and you're done!

And you're DONE.


### Stretch Goals

* Use `forEach` instead of a loop. [This is a pretty good in-depth article on `forEach`](https://appdividend.com/2018/09/12/javascript-foreach-example/), but you don't need to read the entire thing to use it!
* Make helper functions for your CSS changes. Right now, you may find yourself doing the `style` changes twice; once in the event listener on each item, and once in your "Meteor Me" button code. But you could write a helper function that takes in a node element and runs the `opacity` change (and one each for the other two!), and then call that on the element you want to change. It's not a huge win (Write Everything Twice, and that's exactly what we're doing), but it's a good exercise for when we DO need this kind of helper function.
