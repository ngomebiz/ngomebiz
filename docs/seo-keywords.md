# SEO keyword map

Candidate keywords for ngomebiz.com, mapped to pages. Drafted 28 November 2026.

These have **not been checked against real search volumes**. Before acting on them:
- Check volumes in Google Keyword Planner and Google Trends, with the location set to Tanzania.
- Compare phrases against each other; the absolute numbers will be small.
- Have a native speaker confirm the Kiswahili phrases. Many Tanzanians search in English or mix the two.

## Existing pages

| Page | Main keyword | Related keywords | What to change |
|---|---|---|---|
| `/en/` | invoice app Tanzania | invoicing app for small business, billing app Tanzania, invoice maker app, receipt app Tanzania, accounting app Tanzania | The title doesn't mention Tanzania. Change it to something like "NgomeBiz: Invoice & VAT App for Small Businesses in Tanzania". Keep the H1 slogan, but add a small line above it: "Invoicing app for Tanzania Mainland & Zanzibar". |
| `/sw/` | programu ya ankara | app ya risiti, programu ya hesabu za biashara, ankara kwa simu, kumbukumbu za biashara | The title already targets this well. Check whether people say "ankara" or "risiti" more, and put the more common one first. |
| `/privacy`, `/terms` | — | — | Don't target any keywords. |

Pages that compete for the same search hurt each other. Keep "app" searches on the two homepages, and "how to", "calculator" and "template" searches on the new pages below.

## New pages, most valuable first

Each one is a pair, `/en/…` and `/sw/…`, linked with hreflang like the homepages.

| # | Page (en / sw) | Main keyword | Related keywords | Why |
|---|---|---|---|---|
| 1 | `/en/vat-calculator/`, `/sw/kikokotoo-cha-vat/` | VAT calculator Tanzania | 18% VAT calculator, Zanzibar 15% VAT calculator, how to calculate VAT from gross price, kikokotoo cha VAT, jinsi ya kukokotoa VAT | A simple tool people use often and share. It shows off the 18/118 per-line method, and "Do this on every invoice automatically" leads straight to the app. |
| 2 | `/en/vat-invoice-tanzania/`, `/sw/ankara-ya-vat/` | VAT invoice Tanzania | TRA VAT invoice requirements, tax invoice format Tanzania, what must be on a VAT invoice, ankara ya kodi, ankara ya VAT | People searching this have to issue invoices, which is the core customer. |
| 3 | `/en/zanzibar-vat/`, `/sw/vat-zanzibar/` | Zanzibar VAT | ZRA VAT 15%, ZRA VAT return, Zanzibar VAT invoice, VAT Zanzibar | Few sites cover this well, and NgomeBiz supports Zanzibar's VAT, which many tools don't. |
| 4 | `/en/invoice-template/`, `/sw/mfano-wa-ankara/` | invoice template Tanzania | free invoice template, invoice format Tanzania, mfano wa ankara, fomu ya ankara | Lots of searches. Offer a free template to download, then "or make one in a minute with the app". |
| 5 | `/en/vat-return-tanzania/`, `/sw/ritani-ya-vat/` | VAT return Tanzania | how to file VAT return TRA, VAT return deadline Tanzania, ritani ya VAT | Ties into the tax-period feature. The site already says "you still submit your return yourself", so explain how to do it. |
| 6 | `/en/business-record-keeping/`, `/sw/kumbukumbu-za-biashara/` | business record keeping Tanzania | how to keep business records, stock record book, daftari la mauzo, jinsi ya kutunza kumbukumbu za biashara | Draws in people who still use receipt books, the problem the homepage describes. |

## Use with care

- **EFD / VFD receipts** (TRA's electronic fiscal receipts): probably the most searched topic in this space. Only make a page target them if NgomeBiz actually issues fiscal receipts. If it doesn't, a page explaining how invoices and EFD receipts work together is fine, but must say clearly that the app doesn't replace an EFD.
- **Tax rules:** any page about tax rules (thresholds, deadlines, required invoice details) should be checked against TRA and ZRA's own guidance before it's published.

## Where each page's keywords go

- The main keyword goes in the title, the H1, the URL and the first sentence.
- Related keywords go in the H2 headings and the FAQ answers.
- Each new page also needs a link to `/en/#download` (or `/sw/#download`), a link from the homepage footer under a new "Guides" heading, and an entry in `site/sitemap.xml`.

## Review

After about four weeks, compare this list with the query report in Search Console (Performance → Queries). Rewrite pages that get impressions but few clicks, and drop keywords that bring no impressions at all. Update this file as you go.
