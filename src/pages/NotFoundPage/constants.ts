export const notFoundCodeMd = `const page = findPage('you-were-looking-for');

if (!page) {
  console.log("Oops! Looks like you took a wrong turn in the codebase.");
  console.log("But hey, since you're here...");
  console.log("🔍 Go back to the homepage and explore more cool stuff!");
  throw new Error("404: PageNotFoundError 😢");
}


/* Suggestions:
 * - Check the URL for typos
 * - Use the site navigation
 * - Or hit CMD+Z in real life 😅
 */

redirect('home');
}`;

export const notFoundCodeXs = `const page = findPage('you-were-looking-for');

if (!page) {
  throw new Error("404: PageNotFoundError 😢");
}

redirect('home');
}`;

export const notFoundCode = `throw new Error(
  "404: PageNotFoundError 😢");

goBack() || goHome();`;
