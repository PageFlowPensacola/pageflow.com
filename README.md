# pageflow.com

The pageflow website, built and hosted by GitHub Pages (Jekyll). Every push to `main` publishes to https://pageflow.com.

```
index.html             homepage (plain HTML, served as is)
_layouts/default.html  header and footer for the other pages
privacy-policy.md      privacy policy (uses the layout)
404.html               "page not found" page
css/styles.css         all styles; colours and sizes are variables at the top
js/main.js             phone menu, footer year, contact email, pilot form
img/                   logos, social-share image
CNAME                  keeps the pageflow.com domain connected; don't remove
```

The header and footer exist twice: in `index.html` and in `_layouts/default.html`. Change both if you edit them.

## Pilot form

The form has no `action` yet, so *Request a pilot* opens the visitor's email app addressed to sales@pageflow.com. To receive submissions directly, set the form's `action` to an endpoint that accepts a POST of form data and returns 2xx; the script then sends it in the background.

## Preview locally

The homepage opens straight from disk (`index.html`). To preview everything as GitHub builds it, install Ruby and run `bundle install` then `bundle exec jekyll serve`, and visit http://localhost:4000.
