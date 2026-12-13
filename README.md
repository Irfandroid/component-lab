# Component Lab

A small lab for the states most demos skip: disabled buttons, invalid fields, switches, segmented controls, and a streaming answer panel.

Live demo: https://irfandroid.github.io/demos/components/

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Phosphor icons.

## Run

```bash
npm install
npm run dev
npm run build
```

## Notes

- Every control is keyboard operable and has visible focus.
- Invalid fields use native attributes plus `aria-invalid`.
- The answer panel simulates streaming text locally; there is no network request.
