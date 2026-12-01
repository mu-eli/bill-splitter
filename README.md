# Bill Splitter

A React app for keeping track of who owes whom after eating out with friends. Pick a friend, enter the bill, and see the new balance before you save it.

![Bill Splitter screenshot](public/Screenshot.png)

## Features

- Friend list with colour-coded balances (you owe / they owe you / even)
- Add new friends with a name and avatar
- Split a bill: your share is entered, your friend's share is calculated
- Live summary showing the friend's balance after the split
- Responsive: side-by-side on desktop, stacked on tablet, and on phones the form opens inside the selected friend's card

## Built with

- React (`useState`, `useEffect`, a custom `useMediaQuery` hook)
- Plain CSS with custom properties and media queries

## Getting started

```bash
git clone https://github.com/mu-eli/bill-splitter.git
cd bill-splitter
npm install
npm start
```

## What I practised

- Lifting state up and passing handlers down through props
- Derived state (friend's expense and new balance are calculated, not stored)
- Component composition with `children` and JSX passed as props
- Resetting a component's state with the `key` prop
- Writing a custom hook with `useEffect` and cleanup

## Credits

Based on the Eat-'N-Split project from Jonas Schmedtmann's _The Ultimate React Course_, rebuilt with my own design.
