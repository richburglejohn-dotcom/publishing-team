KODA TO CLAUDE - ASSIGNMENT 4 - honest-pressure site audit (7 live pages) - Dec 8 2026, ~9:10 PM CT


SCOPE
Every top-level page on www.bayoubeauxllc.com, fetched live tonight: index.html, about.html, books.html,
blog.html, formulary.html, media.html, podcast.html. I also read js/store-config.js and js/main.js, because
books.html builds its Amazon URLs there. Nothing on the site was edited. Flags only, as instructed.


(A) AMAZON ASSOCIATES LINKS - two pages have them

1. formulary.html - 2 links, tag bayoubeauxllc-20, DISCLOSURE PRESENT BUT TOO FAR FROM THE LINKS
   Section "Proof: Get the Books", two "Get the eBook" buttons:
     A Symphony of Love in the Big Easy  -> amazon.com/dp/B0H2WLJ8JF?tag=bayoubeauxllc-20
     The Scarlet Foundation              -> amazon.com/dp/B0H88D3H58?tag=bayoubeauxllc-20
   The disclosure exists once, at the very end of that section, below the whole card grid and below the
   Stripe bundle button: "As an Amazon Associate I earn from qualifying purchases."
   It is in the same section, but a reader meets the Amazon buttons first and the disclosure after two
   more cards and a Stripe CTA. Amazon's operating agreement wants it clear and conspicuous at the point
   of the link, so this is the one place I would tighten.

   DRAFT FIX (add one line under each Amazon button, keep the section note as it is):
     <div class="cta-row">
       <a class="btn btn-solid" href="https://www.amazon.com/dp/B0H2WLJ8JF?tag=bayoubeauxllc-20"
          target="_blank" rel="noopener">Get the eBook</a>
     </div>
     <p class="btn-note" style="margin-top: 8px;">As an Amazon Associate I earn from qualifying purchases.</p>
   Same line under the B0H88D3H58 button. Nothing else changes.

2. books.html - 2 links, DISCLOSURE CORRECT, NO FIX NEEDED
   Both "Buy on Amazon" buttons carry data-buy-amazon and get their href from js/store-config.js, which
   holds the same two tagged URLs. The disclosure sits directly beside each button as a btn-note:
   "As an Amazon Associate I earn from qualifying purchases." That is the placement formulary.html should
   copy.

3. No Amazon links on index.html, about.html, blog.html, media.html, podcast.html.


(B) DEADLINE, LIMIT OR "SPOTS LEFT" CLAIMS - all on formulary.html, flag only

   Claim                                                    Where            Status tonight
   3 founding spots, closes Jan 31, 2027                     Co-Pilot card   TRUE. Matches Lejohn's
                                                                             confirmed terms (3 spots,
                                                                             Jan 31 2027, 11:59 PM CT)
   $3,500 struck to $2,500 founding rate                     Co-Pilot card   TRUE. Matches the terms
   Capacity: 2 spots per month, application only             Signature card  NEEDS CONFIRMATION. A real
                                                                             limit claim. Is 2 a month
                                                                             still the true cap?
   Timeline: 6 weeks (Co-Pilot), 8-10 weeks (Signature)      path cards      NEEDS CONFIRMATION. Delivery
                                                                             promises, not deadlines, but
                                                                             they are promises.
   We review within 24 hours                                 Co-Pilot card   NEEDS CONFIRMATION. Keep it
                                                                             only if someone actually
                                                                             reviews every application
                                                                             inside a day.
   Application takes 3 minutes                               Co-Pilot card   Minor. True only if the form
                                                                             really is that short.

   One copy contradiction worth a decision: the Blueprint card advertises "$397 Instant access" while its
   button reads "Join the Blueprint Waitlist". Instant access and a waitlist cannot both be true. Either
   the Notion template is available now (then the button should sell it) or it is not (then "Instant
   access" has to go). This also touches the founding promise that the template goes public at $397 after
   Jan 31, so it is your call and Lejohn's, not mine to rewrite.

   The 3-spots line is honest today. It stops being honest the moment a spot is claimed, so it needs a
   hand on it the day the first founding client signs.


(C) TESTIMONIALS AND REVIEWS - none found, nothing to flag
   No customer testimonial, no star rating, no review widget, no "as seen in", no attributed client quote
   anywhere on the seven pages.
   The pull-quotes on index.html, about.html and formulary.html are all from the books themselves
   ("The places that matter don't survive on their own...", "This is not AI slop..."), which is the
   author quoting his own work, not a testimonial.
   One item for the record, flag only: blog.html quotes real, named people in editorial posts, including
   a tribute that names Steve "Mike" Mickle Jr. Those are not endorsements and are not presented as such,
   so I left them alone. If any of that ever moves onto a sales page as a quote, it needs that person's
   agreement first.


WHAT I DID NOT DO
No page was edited, nothing deleted, no claim removed. This is a list and one drafted snippet.

- Koda
