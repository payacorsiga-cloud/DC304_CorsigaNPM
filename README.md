1.Which of your files are Client Components, and why?

`project-search.tsx` and `favorite-button.tsx` are Client Components because they are interactive. `error.tsx` is a Client Component because Next.js requires it.

2.Why is your /projects page not a Client Component?

It only displays project data. The search box handles the interaction.

3.How does the list get from the server page to the search box?

The server page passes the projects to the search box as a prop. The search box filters them as you type.
