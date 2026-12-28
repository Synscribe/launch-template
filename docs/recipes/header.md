# Header and dropdown menus

The header helps a new visitor find the page that fits them, then keeps one button in reach. By default it has Use Cases, Features, Blog and Contact. Comparison pages stay in the footer, because people reach them from search.

## What updates itself

- **Use cases** come from `src/content/use-cases`. A new page appears in the menu as soon as its file exists.
- **Group names** come from `groups.json`. They appear once there are seven or more use cases. With fewer, a name above one or two links only repeats them.
- **Columns** go from two to three at 11 links.
- **Colors and corners** use the tokens in `src/app/globals.css`, so the menu follows the client's brand.

## Set it up for a client

1. Edit the items and their order in `src/config/navigation.tsx`. Rename them to the client's words, such as Services or Industries.
2. Rewrite each menu's `introduction`: one sentence that helps someone choose.
3. Give every use case a `menuDescription` in its JSON file. Say what the reader gets, in about 45 characters so it fits on one line. Phones show only the names.
4. Replace `features` in `src/config/site.ts`, which the footer also uses. The template's features link to homepage sections. Once the client has feature pages, link to those.
5. Choose icons or small photos in `navigation.tsx`, or use neither. They appear only when every link in that menu has one, so a half-finished set never shows. Use photos when the pages look different from each other, such as a warehouse and a building site. For a photo, use `next/image` with an empty `alt`.
6. Update the footer columns in `src/config/site.ts`.
7. Set the button in `src/components/site-header.tsx` (`HOME-01`).
8. Delete each `TEMPLATE_PLACEHOLDER_NAVIGATION` marker once its file holds the client's content. `pnpm launch:verify` fails `BRAND-05` until they are gone.

## When to use a dropdown

- Use one when there are three or more pages to choose from. For fewer, leave out `menu` and the item becomes a plain link.
- Keep the header to five items or fewer.
- Past about 15 pages, show the most important ones and let "See all" lead to the rest.

## Files

- Items and icons: `src/config/navigation.tsx`
- Menu contents, shared by desktop and phone: `src/components/navigation-panel.tsx`
- Opening and closing on desktop: `src/components/desktop-nav.tsx`
- Phone menu: `src/components/mobile-nav.tsx`

## Check it

- Open each menu with a mouse, with a tap, and with only the keyboard. Escape closes it.
- Try a phone, a tablet and a 1024px laptop. The phone menu is used below 1024px.
- Turn JavaScript off. The desktop menus still open and every link is in the HTML (`SEO-06`).
- Follow every link, including links to homepage sections (`ROUTE-01`).
- Run `pnpm check`, `pnpm build` and the live launch audit.

## Remove a menu

Delete its `menu` in `src/config/navigation.tsx` to leave a plain link, or delete the whole item. If you remove use cases from the site, also delete `getUseCaseGroups` and its icons there.
