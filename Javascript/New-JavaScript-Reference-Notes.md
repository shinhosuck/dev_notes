# JavaScript Reference Notes

## 1. URL and Query Parameters

### Using the URL API

```javascript
const url = new URL(document.URL);

// Get a single query parameter
const pk = url.searchParams.get('pk');

// Get all query parameters as an object
const queriesObj = Object.fromEntries(url.searchParams.entries());
```

### Using URLSearchParams directly

```javascript
const pk = new URLSearchParams(window.location.search).get('pk');
```

### URLSearchParams methods

```javascript
const params = new URLSearchParams(window.location.search);

params.get('q');          // Get a parameter
params.getAll('q');       // Get all values for a parameter
params.has('q');          // Check if parameter exists
params.set('q', 'music'); // Set or replace a parameter
params.append('q', 'rock'); // Add another value
params.delete('q');       // Remove a parameter
```

`URL` and `URLSearchParams` are native browser APIs.

---

## 2. FormData

### Loop through FormData entries

```javascript
for (const obj of formData.entries()) {
    console.log(obj);
}
```

Or use destructuring:

```javascript
for (const [key, value] of formData.entries()) {
    console.log(key, value);
}
```

### Get a FormData value

```javascript
const title = formData.get('title');
```

### Get multiple values with the same name

```javascript
const files = formData.getAll('files');
```

### Convert FormData to an object

```javascript
const formObject = Object.fromEntries(formData.entries());
```

Note: Repeated keys are overwritten when converting to a regular object.

---

## 3. Django CSRF Token

### Get CSRF token from a Django form

```javascript
const csrf = document.getElementsByName('csrfmiddlewaretoken');
console.log(csrf[0].value);
```

Alternative:

```javascript
const csrf = document.querySelector('[name="csrfmiddlewaretoken"]');
console.log(csrf.value);
```

### Send CSRF token with Fetch

```javascript
fetch('/some-url/', {
    method: 'POST',
    headers: {
        'X-CSRFToken': csrf.value
    },
    body: formData
});
```

When sending `FormData`, let the browser set the `Content-Type` header automatically.

---

## 4. Window Location and Redirects

### Get current URL

```javascript
window.location.href;
```

### Get current pathname

```javascript
window.location.pathname;
```

### Get query string

```javascript
window.location.search;
```

### Get location object

```javascript
window.location;
```

### Redirect to another URL

```javascript
const data = 'dog';

window.location.href = `https://www.google.com/search?q=${encodeURIComponent(data)}`;
```

### Open a new tab

```javascript
window.open(
    `https://www.google.com/search?q=${encodeURIComponent(data)}`,
    '_blank'
);
```

---

## 5. History API

### Change URL without reloading the page

```javascript
window.history.replaceState(null, '', '/new/url/');
window.history.pushState(null, '', '/new/url/');
```

- `pushState()` adds a new history entry.
- `replaceState()` replaces the current history entry.

### History navigation

```javascript
history.back();    // Previous page
history.forward(); // Next page
history.go(-1);    // Go back one entry
history.go(1);     // Go forward one entry
```

### Replace current history state

```javascript
window.history.replaceState(
    { state: null },
    '',
    'sign-in'
);
```

Note: `pushState()` and `replaceState()` do not trigger a page reload. They also do not automatically trigger a `popstate` event.

---

## 6. Scroll Position and Element Dimensions

### Get current vertical scroll position

```javascript
window.addEventListener('scroll', function() {
    console.log(window.scrollY);
});
```

`window.pageYOffset` is an older equivalent.

### Get document height

```javascript
console.log(document.documentElement.scrollHeight);
```

### Get viewport dimensions

```javascript
console.log(window.innerHeight);
console.log(window.innerWidth);
```

- `innerHeight` = viewport height.
- `innerWidth` = viewport width.

### Element dimensions

```javascript
// Offset height: includes padding and borders
console.log(main.children[0].offsetHeight);

// Client height: includes padding, excludes borders and scrollbars
console.log(main.children[0].clientHeight);
```

### Get element position

```javascript
const position = element.offsetTop;
```

### Get element dimensions and position relative to viewport

```javascript
const navHeight = linksContainer.getBoundingClientRect().height;
```

### Scroll to a position

```javascript
window.scrollTo(0, 500);
```

Or:

```javascript
window.scrollTo({
    top: 500,
    left: 0,
    behavior: 'smooth'
});
```

### Scroll an element into view

```javascript
element.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
});
```

### Scroll down button using an anchor

```javascript
scrollDownBtn.addEventListener('click', function(e) {
    e.preventDefault();

    const elementId = e.currentTarget.getAttribute('href').slice(1);
    const element = document.querySelector(`#${elementId}`);

    const position = element.offsetTop;

    window.scrollTo({
        left: 0,
        top: position - 83,
        behavior: 'smooth'
    });
});
```

---

## 7. DOM Events

### DOMContentLoaded

```javascript
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM content loaded');
});
```

Fires when the HTML document has been parsed and the DOM is constructed. It does not wait for images and other external resources to finish loading.

### Load event

```javascript
window.addEventListener('load', function() {
    console.log('Everything loaded');
});
```

Fires after the page and its dependent resources, such as images and stylesheets, have loaded.

### Check document loading state

```javascript
document.readyState === 'complete';
```

Possible values:

- `loading`
- `interactive`
- `complete`

### Click event

```javascript
window.addEventListener('click', function(event) {
    console.log(event.target);
});
```

### Event target

```javascript
event.target;        // Element that triggered the event
event.currentTarget; // Element handling the event
```

### Get event composed path

```javascript
const path = event.composedPath();

path.forEach(element => {
    console.log(element);
});
```

### Event handler properties

```javascript
onclick
onsubmit
```

Prefer `addEventListener()` for most event handling.

---

## 8. DOM Manipulation

### Create an element

```javascript
const ele = document.createElement('div');
```

### Create a text node

```javascript
const content = document.createTextNode('hello world');
```

### Append and insert elements

```javascript
container.append(element);
container.prepend(element);
container.insertBefore(newElement, existingElement);
```

### Insert HTML

```javascript
container.insertAdjacentHTML('afterbegin', alertMessage);
```

Positions:

- `beforebegin`
- `afterbegin`
- `beforeend`
- `afterend`

Use `insertAdjacentHTML()` only with trusted or properly sanitized HTML. For user-provided text, prefer `textContent`.

### Create a document fragment

```javascript
const fragment = document.createDocumentFragment();

const ele = document.createElement('div');
fragment.append(ele);

container.append(fragment);
```

A DocumentFragment allows you to build a group of nodes before inserting them into the document. It is useful for batch DOM construction.

### DOM navigation

```javascript
element.firstElementChild;
element.lastElementChild;
element.previousElementSibling;
element.nextElementSibling;
element.parentElement;
element.children;
```

### Check whether an element contains another element

```javascript
container.contains(element);
```

Checks whether the specified node is the element itself or one of its descendants.

### Focus an element

```javascript
element.focus();
```

---

## 9. Navigation Menu Example

Close navigation items when clicking outside the menu controls:

```javascript
window.addEventListener('click', function(event) {
    if (navItems.classList.contains('show-nav-items')) {

        if (
            event.target === navOpenBtn ||
            event.target === barsBtn ||
            event.target === navCloseBtn ||
            event.target === closeBtn
        ) {
            console.log('Do nothing');
        } else {
            navItems.classList.remove('show-nav-items');
            navOpenBtn.style.display = 'flex';
            navCloseBtn.style.display = 'none';
        }
    }
});
```

---

## 10. Arrays and Array Methods

### Common array methods

```javascript
map()
filter()
reduce()
find()
some()
every()
includes()
indexOf()
join('')
slice()
splice(index, numberOfItemsToRemove)
sort()
push()
pop()
shift()
unshift()
```

### Quick explanations

| Method | Purpose |
|---|---|
| `map()` | Creates a new array by transforming elements |
| `filter()` | Returns elements matching a condition |
| `reduce()` | Reduces an array to a single accumulated value |
| `find()` | Returns the first matching element |
| `some()` | Checks whether at least one element matches |
| `every()` | Checks whether all elements match |
| `includes()` | Checks whether a value exists |
| `indexOf()` | Returns the index of a value |
| `join()` | Joins array elements into a string |
| `slice()` | Returns a portion of an array without changing the original |
| `splice()` | Adds, removes, or replaces array elements |
| `sort()` | Sorts array elements |
| `push()` | Adds to the end |
| `pop()` | Removes from the end |
| `shift()` | Removes from the beginning |
| `unshift()` | Adds to the beginning |

### Delete an array item

```javascript
delete someArray[index];
```

Note: This leaves an empty slot in the array. Prefer `splice()` when you want to remove an element and close the gap.

### Get unique values using Set

```javascript
const newItems = [...new Set(
    menu.map(item => item.category)
)];
```

### Convert iterable to array

```javascript
Array.from(someIterable);
```

### Check whether a value is an array

```javascript
Array.isArray(someValue);
```

---

## 11. Objects

### Get object keys

```javascript
Object.keys(obj);
```

### Get object values

```javascript
Object.values(obj);
```

### Assign properties from one object to another

```javascript
Object.assign(target, source);
```

### Convert object entries

```javascript
Object.entries(obj);
```

### Loop through an object

```javascript
const obj = {
    name: 'jack',
    age: 33
};

for (const key in obj) {
    console.log(obj[key]);
}
```

### Loop through an array

```javascript
const arrayObj = [1, 2, 3, 4, 5];

for (const item of arrayObj) {
    console.log(item);
}
```

Difference:

- `for...in` iterates over enumerable property keys.
- `for...of` iterates over values of an iterable, such as an array.

---

## 12. Strings and String Methods

```javascript
includes()
replace()
replaceAll()
split()
slice()
substring()
join('')
```

### Examples

```javascript
const text = 'Hello World';

text.includes('Hello');

text.replace('World', 'JavaScript');

text.replaceAll(' ', '');

text.slice(0, 5);

text.split(' ');
```

`substr()` is deprecated. Use `slice()` or `substring()` instead.

---

## 13. Date and Time

### Get current year

```javascript
const year = new Date().getFullYear();
```

### Get month, date, and year

```javascript
const getMonthDateYear = function() {
    const data = new Date();

    const result = `${data.getMonth() + 1}/${data.getDate()}/${data.getFullYear()}`;

    console.log(result);
};

getMonthDateYear();
```

JavaScript months start at zero, so add one to `getMonth()`.

### Get formatted date and time

```javascript
const date = new Date();

console.log(
    date.toDateString(),
    date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    })
);
```

---

## 14. Fetch API and Asynchronous JavaScript

### Fetch data using async/await

```javascript
const url = 'https://course-api.com/react-tabs-project';

const fetchData = async () => {
    const response = await fetch(url);
    const data = await response.json();

    console.log(data);
};

fetchData();
```

### Fetch without async/await

```javascript
fetch('https://api.com')
    .then(response => response.json())
    .then(data => console.log(data));
```

### Promise.all()

```javascript
await Promise.all(
    ids.map(id => getPosts(id))
);
```

- Starts all promises.
- Waits until all fulfill.
- Rejects as soon as one promise rejects.
- Does not automatically cancel the remaining operations.

### Promise.allSettled()

```javascript
await Promise.allSettled(
    ids.map(id => getPosts(id))
);
```

- Waits for all promises to settle.
- Returns a result for every promise.
- Each result has either `fulfilled` or `rejected` status.

Example result:

```javascript
[
    { status: 'fulfilled', value: 'data' },
    { status: 'rejected', reason: 'error' }
]
```

---

## 15. Miscellaneous JavaScript

### Random number

```javascript
const randomNum = Math.floor(Math.random() * 1000000);
```

### Type checking

```javascript
typeof someValue;

someValue instanceof Object;
```

### Boolean object

```javascript
new Boolean(true);
```

Prefer primitive booleans instead:

```javascript
const isActive = true;
```

### Number formatting

```javascript
const price = 12.3456;

price.toFixed(2); // "12.35"
```

`toFixed()` returns a string, not a number.

### Console methods

```javascript
console.log(obj);
console.dir(obj);
```

### Get array item index

```javascript
items.indexOf(item);
```

### Set

```javascript
const uniqueItems = new Set();
```

A Set stores unique values.

---

## 16. JavaScript Modules

### Import error

```text
Uncaught SyntaxError: Cannot use import statement
```

One possible cause is that the script is not configured as a module.

### Set script type to module

```html
<script type="module" src="./main.js"></script>
```

This allows the use of `import` and `export`.

---

## 17. Useful Browser Properties and Methods

| Property / Method | Purpose |
|---|---|
| `window.location` | Current location object |
| `window.location.href` | Full URL |
| `window.location.reload()` | Reload current page |
| `window.history` | Browser history object |
| `window.innerHeight` | Viewport height |
| `window.innerWidth` | Viewport width |
| `window.scrollY` | Vertical scroll position |
| `document.readyState` | Document loading state |
| `document.createElement()` | Create a DOM element |
| `document.createDocumentFragment()` | Create a document fragment |
| `element.getBoundingClientRect()` | Element position and dimensions |
| `element.scrollIntoView()` | Scroll element into view |
| `element.contains()` | Check DOM containment |

